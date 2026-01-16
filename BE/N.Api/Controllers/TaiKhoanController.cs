using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using N.Api.Dto;
using N.Api.Hellper;
using N.Model.Entities;
using N.Service.AesEncryptionService;
using N.Service.Common;
using N.Service.Constant;
using N.Service.Core.Mapper;
using N.Service.DonHangService;
using N.Service.Dto;
using N.Service.GameService;
using N.Service.MediaService;
using N.Service.TaiKhoanService;
using N.Service.TaiKhoanService.Dto;
using N.Service.TaiKhoanService.Request;

namespace N.Controllers
{
    [Route("api/[controller]")]
    public class TaiKhoanController : HinetController
    {
        private readonly ITaiKhoanService _taiKhoanService;
        private readonly IGameService _gameService;
        private readonly IMediaService _mediaService;
        private readonly IMapper _mapper;
        private readonly ILogger<TaiKhoanController> _logger;
        private readonly IEncryptionService _encryptionService;
        private readonly IDonHangService _donHangService;

        public TaiKhoanController(
            ITaiKhoanService taiKhoanService,
            IMapper mapper,
            ILogger<TaiKhoanController> logger,
            IGameService gameService,
            IMediaService mediaService,
            IEncryptionService encryptionService,
            IDonHangService donHangService)
        {
            _taiKhoanService = taiKhoanService;
            _mapper = mapper;
            _logger = logger;
            _gameService = gameService;
            _mediaService = mediaService;
            _encryptionService = encryptionService;
            _donHangService = donHangService;
        }

        [HttpPost("GetList")]
        [Authorize(Roles = "Admin")]
        public async Task<DataResponse<PagedList<TaiKhoanDto>>> GetList(
            [FromBody] TaiKhoanSearchRequest search)
        {
            try
            {
                search.RevealSensitive = true;
                var result = await _taiKhoanService.GetList(search);
                return DataResponse<PagedList<TaiKhoanDto>>
                    .Success(result, "Lấy danh sách tài khoản thành công");
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "GetList TaiKhoan error");
                return DataResponse<PagedList<TaiKhoanDto>>
                    .False("Lỗi lấy danh sách tài khoản", new[] { ex.Message });
            }
        }

        [HttpPost("GetListPublish")]
        [AllowAnonymous]
        public async Task<DataResponse<PagedList<TaiKhoanDto>>> GetListPublish(
    [FromBody] TaiKhoanSearchRequest search)
        {
            try
            {
                search.TrangThaiList = new List<string>
                {
                    TrangThaiTaiKhoanConstant.DANG_BAN,
                    TrangThaiTaiKhoanConstant.DANG_GIU_CHO
                };
                var result = await _taiKhoanService.GetListForUser(search);
                return DataResponse<PagedList<TaiKhoanDto>>
                    .Success(result, "Lấy danh sách tài khoản thành công");
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "GetList TaiKhoan error");
                return DataResponse<PagedList<TaiKhoanDto>>
                    .False("Lỗi lấy danh sách tài khoản", new[] { ex.Message });
            }
        }

        [HttpGet("GetDetail/{id}")]
        public async Task<DataResponse<TaiKhoanDto>> GetDetail(Guid id)
        {
            try
            {
                var isAdmin = HasRole("Admin");
                var taiKhoan = await _taiKhoanService.GetDetail(id, revealSensitive: isAdmin);
                if (taiKhoan == null)
                    return DataResponse<TaiKhoanDto>.False("Không tìm thấy tài khoản");

                return DataResponse<TaiKhoanDto>
                    .Success(taiKhoan, "Lấy chi tiết tài khoản thành công");
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "GetDetail TaiKhoan error");
                return DataResponse<TaiKhoanDto>
                    .False("Lỗi lấy tài khoản", new[] { ex.Message });
            }
        }

        [HttpGet("GetDetailByCode")]
        [AllowAnonymous]
        public async Task<DataResponse<TaiKhoanDto>> GetDetailByCode(string code)
        {
            try
            {
                var taiKhoan = await _taiKhoanService.GetDetailByCode(code);
                if (taiKhoan == null)
                    return DataResponse<TaiKhoanDto>.False("Không tìm thấy tài khoản");
                return DataResponse<TaiKhoanDto>.Success(taiKhoan, "Lấy chi tiết tài khoản thành công");
            }
            catch (Exception ex)
            {
                return DataResponse<TaiKhoanDto>.False("Lỗi lấy tài khoản", new[] { ex.Message });
            }
        }

        [HttpPost("GetByIds")]
        [AllowAnonymous]
        public async Task<DataResponse<List<TaiKhoanDto>>> GetByIds([FromBody] List<Guid> ids)
        {
            var items = await _taiKhoanService.GetDtoByIdsAsync(ids);
            return DataResponse<List<TaiKhoanDto>>.Success(items);
        }

        [HttpPost("Create")]
        [Authorize(Roles = "Admin")]
        public async Task<DataResponse<TaiKhoanDto>> Create(
            [FromBody] UpsertTaiKhoanRequest request)
        {
            try
            {
                if (!string.IsNullOrWhiteSpace(request.Code))
                {
                    var exists = await _taiKhoanService.ExistsByCodeAsync(request.Code);
                    if (exists)
                    {
                        return DataResponse<TaiKhoanDto>.False("Mã tài khoản đã tồn tại");
                    }
                }

                var entity = _mapper.Map<UpsertTaiKhoanRequest, TaiKhoan>(request);
                if(string.IsNullOrEmpty(entity.Code))
                {
                    entity.Code = await GenerateUniqueCode(8);
                }

                // ===== ENCRYPT thông tin bàn giao =====
                entity.LoginUserEncrypted =
                    _encryptionService.Encrypt(request.LoginUser);

                entity.LoginPasswordEncrypted =
                    _encryptionService.Encrypt(request.LoginPassword);

                entity.EmailEncrypted =
                    _encryptionService.Encrypt(request.Email);

                entity.EmailPasswordEncrypted =
                    _encryptionService.Encrypt(request.EmailPassword);

                // ===== Field hệ thống =====
                entity.DaTraThongTin = false;
                entity.NguoiMuaId = null;
                entity.ThoiDiemBan = null;

                await _taiKhoanService.CreateAsync(entity);

                if (request.Medias?.Any() == true)
                {
                    await _mediaService.SyncAsync(
                        entityType: "TAIKHOAN",
                        entityId: entity.Id,
                        medias: request.Medias
                    );
                }
                var dto = _mapper.Map<TaiKhoan, TaiKhoanDto>(entity);
                
                // Populate sensitive info for response
                dto.LoginUser = request.LoginUser;
                dto.LoginPassword = request.LoginPassword;
                dto.Email = request.Email;
                dto.EmailPassword = request.EmailPassword;
                dto.ThongTinKhac = request.ThongTinKhac;

                return DataResponse<TaiKhoanDto>
                    .Success(dto, "Tạo tài khoản thành công");
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Create TaiKhoan error");
                return DataResponse<TaiKhoanDto>
                    .False("Lỗi tạo tài khoản", new[] { ex.Message });
            }
        }

        [HttpPut("Update/{id}")]
        [Authorize(Roles = "Admin")]
        public async Task<DataResponse<TaiKhoanDto>> Update(
            Guid id,
            [FromBody] UpsertTaiKhoanRequest request)
        {
            try
            {
                var entity = await _taiKhoanService.GetByIdAsync(id);
                if (entity == null)
                    return DataResponse<TaiKhoanDto>.False("Không tìm thấy tài khoản");

                if (!string.IsNullOrWhiteSpace(request.Code) && !string.Equals(entity.Code, request.Code))
                {
                    var exists = await _taiKhoanService.ExistsByCodeAsync(request.Code);
                    if (exists)
                    {
                        return DataResponse<TaiKhoanDto>.False(
                            "Mã tài khoản đã tồn tại",
                            new[] { "CODE_EXISTS" }
                        );
                    }
                }


                entity = _mapper.Map(request, entity);


                // ===== KHÓA thông tin bàn giao nếu đã bán =====
                var isLocked = entity.NguoiMuaId.HasValue || entity.DaTraThongTin;

                if (!isLocked)
                {
                    if (!string.IsNullOrEmpty(request.LoginUser))
                    {
                        entity.LoginUserEncrypted =
                            _encryptionService.Encrypt(request.LoginUser);
                    }

                    if (!string.IsNullOrEmpty(request.LoginPassword))
                    {
                        entity.LoginPasswordEncrypted =
                            _encryptionService.Encrypt(request.LoginPassword);
                    }

                    if (!string.IsNullOrEmpty(request.Email))
                    {
                        entity.EmailEncrypted =
                            _encryptionService.Encrypt(request.Email);
                    }

                    if (!string.IsNullOrEmpty(request.EmailPassword))
                    {
                        entity.EmailPasswordEncrypted =
                            _encryptionService.Encrypt(request.EmailPassword);
                    }
                }

                // Không cho update field hệ thống
                entity.NguoiMuaId = entity.NguoiMuaId;
                entity.ThoiDiemBan = entity.ThoiDiemBan;
                entity.DaTraThongTin = entity.DaTraThongTin;

                await _taiKhoanService.UpdateAsync(entity);
                await _mediaService.SyncAsync(
                     entityId: entity.Id,
                     entityType: "TAIKHOAN",
                     medias: request.Medias
                 );

                var dto = _mapper.Map<TaiKhoan, TaiKhoanDto>(entity);

                // Populate sensitive info for response
                dto.LoginUser = request.LoginUser;
                dto.LoginPassword = request.LoginPassword;
                dto.Email = request.Email;
                dto.EmailPassword = request.EmailPassword;
                dto.ThongTinKhac = request.ThongTinKhac;

                return DataResponse<TaiKhoanDto>
                    .Success(dto, "Cập nhật tài khoản thành công");
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Update TaiKhoan error");
                return DataResponse<TaiKhoanDto>
                    .False("Lỗi cập nhật tài khoản", new[] { ex.Message });
            }
        }

        [HttpDelete("Delete/{id}")]
        [Authorize(Roles = "Admin")]
        public async Task<DataResponse<bool>> Delete(Guid id)
        {
            try
            {
                var entity = await _taiKhoanService.GetByIdAsync(id);
                if (entity == null)
                    return DataResponse<bool>.False("Không tìm thấy tài khoản");

                await _taiKhoanService.DeleteAsync(entity);

                return DataResponse<bool>
                    .Success(true, "Xóa tài khoản thành công");
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Delete TaiKhoan error");
                return DataResponse<bool>
                    .False("Lỗi xóa tài khoản", new[] { ex.Message });
            }
        }

        [HttpGet("GetDropdowns")]
        public async Task<DataResponse<Dictionary<string, List<DropdownOption>>>> GetDropdowns()
        {
            var trangThaiTaiKhoanOptions =
                ConstantExtension.GetDropdownOptions<TrangThaiTaiKhoanConstant>();

            var gameOptions =
                await _gameService.GetDropdownOptions(x => x.Ten, x => x.Code);

            var result = new Dictionary<string, List<DropdownOption>>
            {
                { "TRANGTHAI", trangThaiTaiKhoanOptions },
                { "GAME", gameOptions },
            };

            return DataResponse<Dictionary<string, List<DropdownOption>>>.Success(result);
        }

        [HttpGet("GetRelated/{id}")]
        [AllowAnonymous]
        public async Task<DataResponse<List<TaiKhoanDto>>> GetRelated(Guid id)
        {
            var tk = await _taiKhoanService.GetByIdAsync(id);
            var listTaiKhoan = await _taiKhoanService.GetRelatedAsync(tk);
            return DataResponse<List<TaiKhoanDto>>.Success(listTaiKhoan);
        }


        [HttpPost("GetThongTinTaiKhoan/{id}")]
        [Authorize]
        public async Task<DataResponse<TaiKhoanThongTinBanGiaoDto>> GetThongTinTaiKhoan(Guid id)
        {
            try
            {
                var taiKhoan = await _taiKhoanService.GetByIdAsync(id);
                if (taiKhoan == null)
                    return DataResponse<TaiKhoanThongTinBanGiaoDto>
                        .False("Không tìm thấy tài khoản");

                if (taiKhoan.NguoiMuaId != UserId)
                    return DataResponse<TaiKhoanThongTinBanGiaoDto>
                        .False("Bạn không có quyền xem thông tin tài khoản này");

                var result = new TaiKhoanThongTinBanGiaoDto
                {
                    Code = taiKhoan.Code,
                    LoginUser = _encryptionService.Decrypt(taiKhoan.LoginUserEncrypted),
                    LoginPassword = _encryptionService.Decrypt(taiKhoan.LoginPasswordEncrypted),
                    Email = _encryptionService.Decrypt(taiKhoan.EmailEncrypted),
                    EmailPassword = _encryptionService.Decrypt(taiKhoan.EmailPasswordEncrypted),
                    ThongTinKhac = taiKhoan.ThongTinKhac,
                    ThoiDiemBan = taiKhoan.ThoiDiemBan,
                    MaDonHang = await _donHangService.GetMaDonHangByTaiKhoanId(taiKhoan.Id),
                };

                return DataResponse<TaiKhoanThongTinBanGiaoDto>
                    .Success(result, "Lấy thông tin tài khoản thành công");
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "TraThongTin error");
                return DataResponse<TaiKhoanThongTinBanGiaoDto>
                    .False("Lỗi lấy thông tin tài khoản", new[] { ex.Message });
            }
        }

        private async Task<string> GenerateUniqueCode(int length = 8)
        {
            const int maxRetry = 5;

            for (int i = 0; i < maxRetry; i++)
            {
                var code = CodeGenerator.Generate(length);

                var exists = await _taiKhoanService.ExistsByCodeAsync(code);
                if (!exists)
                    return code;
            }

            throw new Exception("Không thể sinh mã tài khoản duy nhất");
        }
    }
}
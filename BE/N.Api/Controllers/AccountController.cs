using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;
using N.Api.Dto;
using N.Api.Hellper;
using N.Model.Entities;
using N.Service.AppUserService;
using N.Service.AppUserService.Dto;
using N.Service.AppUserService.Request;
using N.Service.Core.Mapper;

namespace N.Controllers
{
    [Route("api/[controller]")]
    public class AccountController : HinetController
    {
        private readonly ILogger<AccountController> _logger;
        private readonly IAppUserService _userService;
        private readonly UserManager<AppUser> _userManager;
        private readonly IWebHostEnvironment _webHostEnvironment;
        private readonly IMapper _mapper;

        public AccountController(
            IAppUserService AuthService,
            ILogger<AccountController> logger,
            UserManager<AppUser> userManager,
            IWebHostEnvironment webHostEnvironment,
            IConfiguration configuration,
            IMapper mapper)
        {
            _logger = logger;
            _userService = AuthService;
            _userManager = userManager;
            _webHostEnvironment = webHostEnvironment;
            _mapper = mapper;
        }

        [HttpPost("Login")]
        [AllowAnonymous]
        public async Task<DataResponse<LoginResponseDto>> Login([FromBody] LoginViewModel model)
        {
            try
            {
                var result = await _userService.LoginUser(model.UserName, model.Password);
                return DataResponse<LoginResponseDto>
                    .Success(result, "Đăng nhập thành công");
            }
            catch (Exception ex)
            {
                throw ex;
            }
        }

        [HttpPost("Register")]
        [AllowAnonymous]
        public async Task<DataResponse<LoginResponseDto>> Register([FromBody] RegisterViewModel model)
        {
            if (string.IsNullOrEmpty(model.Password))
                throw new Exception("Mật khẩu không hợp lệ");

            var user = new AppUser
            {
                UserName = model.UserName,
                Email = model.Email,
                PhoneNumber = model.PhoneNumber,
                LockoutEnabled = false
            };

            var createResult = await _userManager.CreateAsync(user, model.Password);
            if (!createResult.Succeeded)
                throw new Exception(string.Join(", ", createResult.Errors.Select(x => x.Description)));

            var token = _userService.GenToken(user);

            return DataResponse<LoginResponseDto>
                .Success(token, "Đăng ký và đăng nhập thành công");
        }

        [HttpGet("GetInfo")]
        [Authorize]
        public async Task<DataResponse<AppUserDto>> GetInfo()
        {
            var result = await _userService.GetInfo(UserId);
            if (result != null && result.MenuData != null)
            {
                foreach (var item in result.MenuData)
                {
                    if (!string.IsNullOrEmpty(item.Icon))
                    {
                        item.Icon = ConvertToBase64.GetContentFile(item.Icon, _webHostEnvironment);
                    }
                }
            }

            return new DataResponse<AppUserDto>
            {
                Data = result,
                Message = "Lấy thông tin tài khoản thành công",
                Status = true
            };
        }

        [HttpPost("ChangePassword")]
        public async Task<DataResponse<AppUserDto>> ChangePassword([FromBody] ChangePasswordViewModel model)
        {
            if (ModelState.IsValid)
            {
                try
                {
                    var result = await _userService.ChangePassword(UserId, model.OldPassword, model.NewPassword, model.ConfirmPassword);
                    return DataResponse<AppUserDto>.Success(result, "Thay đổi mật khẩu thành công");
                }
                catch (Exception ex)
                {
                    return DataResponse<AppUserDto>.False($"Thay đổi mật khẩu thất bại: {ex.Message}");
                }
            }
            return DataResponse<AppUserDto>.False("Some properties are not valid");
        }
    }
}
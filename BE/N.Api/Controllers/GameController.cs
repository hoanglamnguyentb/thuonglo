using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using N.Api.Dto;
using N.Model.Entities;
using N.Service.Common;
using N.Service.Core.Mapper;
using N.Service.GameService;
using N.Service.GameService.Dto;
using N.Service.GameService.Request;
using N.Service.MediaService;

namespace N.Controllers
{
    [Route("api/[controller]")]
    public class GameController : HinetController
    {
        private readonly IGameService _gameService;
        private readonly IMediaService _mediaService;
        private readonly IMapper _mapper;
        private readonly ILogger<AccountController> _logger;

        public GameController(IGameService gameService, IMapper mapper, ILogger<AccountController> logger, IMediaService mediaService)
        {
            _gameService = gameService;
            _mapper = mapper;
            _logger = logger;
            _mediaService = mediaService;
        }

        [HttpPost("GetList")]
        [Authorize(Roles = "Admin")]
        public async Task<DataResponse<PagedList<GameDto>>> GetList(
            [FromBody] GameSearchRequest search)
        {
            try
            {
                var result = await _gameService.GetList(search);
                return DataResponse<PagedList<GameDto>>.Success(result, "Lấy danh sách game thành công");
            }
            catch (Exception ex)
            {
                return DataResponse<PagedList<GameDto>>.False("Lỗi lấy danh sách", new[] { ex.Message });
            }
        }

        [HttpGet("GetDetail/{id}")]
        [Authorize(Roles = "Admin")]
        public async Task<DataResponse<GameDto>> GetDetail(Guid id)
        {
            try
            {
                var game = await _gameService.GetDetail(id);
                if (game == null)
                    return DataResponse<GameDto>.False("Không tìm thấy game");
                return DataResponse<GameDto>.Success(game, "Lấy chi tiết game thành công");
            }
            catch (Exception ex)
            {
                return DataResponse<GameDto>.False("Lỗi lấy game", new[] { ex.Message });
            }
        }

        [HttpGet("GetDetailByCode")]
        [Authorize(Roles = "Admin")]
        public async Task<DataResponse<GameDto>> GetDetailByCode(string code)
        {
            try
            {
                var game = await _gameService.GetDetailByCode(code);
                if (game == null)
                    return DataResponse<GameDto>.False("Không tìm thấy game");
                return DataResponse<GameDto>.Success(game, "Lấy chi tiết game thành công");
            }
            catch (Exception ex)
            {
                return DataResponse<GameDto>.False("Lỗi lấy game", new[] { ex.Message });
            }
        }

        [HttpPost("Create")]
        [Authorize(Roles = "Admin")]
        public async Task<DataResponse<GameDto>> Create(
            [FromBody] UpsertGameRequest request)
        {
            try
            {
                var game = _mapper.Map<UpsertGameRequest, Game>(request);
                await _gameService.CreateAsync(game);
                if (request.Medias?.Any() == true)
                {
                    await _mediaService.SyncAsync(
                        entityType: "GAME",
                        entityId: game.Id,
                        medias: request.Medias
                    );
                }
                var gameDto = _mapper.Map<Game, GameDto>(game);
                return DataResponse<GameDto>.Success(gameDto, "Tạo game thành công");
            }
            catch (Exception ex)
            {
                return DataResponse<GameDto>.False("Lỗi tạo game", new[] { ex.Message });
            }
        }

        [HttpPut("Update/{id}")]
        [Authorize(Roles = "Admin")]
        public async Task<DataResponse<GameDto>> Update(
            Guid id,
            [FromBody] UpsertGameRequest request)
        {
            try
            {
                var game = await _gameService.GetByIdAsync(id);
                if (game == null)
                    return DataResponse<GameDto>.False("Không tìm thấy game");
                game = _mapper.Map(request, game);
                await _gameService.UpdateAsync(game);
                await _mediaService.SyncAsync(
                     entityId: game.Id,
                     entityType: "GAME",
                     medias: request.Medias
                 );
                var gameDto = _mapper.Map<Game, GameDto>(game);
                return DataResponse<GameDto>.Success(gameDto, "Cập nhật game thành công");
            }
            catch (Exception ex)
            {
                return DataResponse<GameDto>.False("Lỗi cập nhật game", new[] { ex.Message });
            }
        }

        [HttpDelete("Delete/{id}")]
        [Authorize(Roles = "Admin")]
        public async Task<DataResponse<bool>> Delete(Guid id)
        {
            try
            {
                var game = await _gameService.GetByIdAsync(id);
                if (game == null)
                    return DataResponse<bool>.False("Không tìm thấy game");
                await _gameService.DeleteAsync(game);
                return DataResponse<bool>.Success(true, "Xóa game thành công");
            }
            catch (Exception ex)
            {
                return DataResponse<bool>.False("Lỗi xóa game: " + ex.Message);
            }
        }
    }
}
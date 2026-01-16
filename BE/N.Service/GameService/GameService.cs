using Microsoft.EntityFrameworkCore;
using N.Model;
using N.Model.Entities;
using N.Service.Common;
using N.Service.Common.Service;
using N.Service.Core.Mapper;
using N.Service.GameService.Dto;
using N.Service.GameService.Request;
using N.Service.MediaService;

namespace N.Service.GameService
{
    public interface IGameService : IService<Game>
    {
        Task<PagedList<GameDto>> GetList(GameSearchRequest search);

        Task<GameDto?> GetDetail(Guid id);

        Task<List<GameDto>> GetByGameType(string gameType);

        Task<List<GameDto>> GetPublishedGames();

        Task<GameDto?> GetDetailByCode(string gameCode);
    }

    public class GameService : Service<Game>, IGameService
    {
        private readonly IMapper _mapper;
        private readonly IMediaService _mediaService;

        public GameService(AppDbContext context, IMapper mapper, IMediaService mediaService) : base(context)
        {
            _mapper = mapper;
            _mediaService = mediaService;
        }

        public async Task<PagedList<GameDto>> GetList(GameSearchRequest search)
        {
            var query = GetQueryable()
                .Where(x => !x.IsDeleted);

            var totalCount = await query.CountAsync();

            var items = await (
                from g in query
                join m in _mediaService.GetQueryable()
                    on g.Id equals m.EntityId into gm
                orderby g.CreatedDate descending
                select new GameDto
                {
                    Id = g.Id,
                    Ten = g.Ten,
                    Code = g.Code,
                    MoTa = g.MoTa,
                    ThuTuHienThi = g.ThuTuHienThi,
                    TongSoTaiKhoan = g.TongSoTaiKhoan,
                    SoTaiKhoanDaBan = g.SoTaiKhoanDaBan,
                    ChoPhepBan = g.ChoPhepBan,
                    IsHot = g.IsHot,
                    Medias = gm.ToList()
                }
            )
            .Skip((search.PageIndex - 1) * search.PageSize)
            .Take(search.PageSize)
            .ToListAsync();

            return new PagedList<GameDto>(
                items,
                search.PageIndex,
                search.PageSize,
                totalCount
            );
        }

        public async Task<GameDto?> GetDetail(Guid id)
        {
            var Game = await GetByIdAsync(id);
            return Game != null ? _mapper.Map<Game, GameDto>(Game) : null;
        }

        public async Task<GameDto?> GetDetailByCode(string gameCode)
        {
            var Game = await GetQueryable().FirstOrDefaultAsync(x => x.Code == gameCode);
            return Game != null ? _mapper.Map<Game, GameDto>(Game) : null;
        }

        public async Task<List<GameDto>> GetByGameType(string gameType)
        {
            var Games = await GetQueryable()
                .OrderByDescending(x => x.CreatedDate)
                .Select(x => _mapper.Map<Game, GameDto>(x))
                .ToListAsync();

            return Games;
        }

        public async Task<List<GameDto>> GetPublishedGames()
        {
            var Games = await GetQueryable()
                //.Where(x => x.IsPublished && !x.IsDeleted)
                .OrderByDescending(x => x.CreatedDate)
                .Select(x => _mapper.Map<Game, GameDto>(x))
                .ToListAsync();

            return Games;
        }
    }
}
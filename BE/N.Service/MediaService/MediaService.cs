using Microsoft.EntityFrameworkCore;
using N.Model;
using N.Model.Entities;
using N.Service.Common.Service;
using N.Service.Core.Mapper;
using N.Service.MediaService.Request;

namespace N.Service.MediaService
{
    public interface IMediaService : IService<Media>
    {
        Task SyncAsync(string entityType, Guid entityId, List<UpsertMediaRequest> medias);
    }

    public class MediaService : Service<Media>, IMediaService
    {
        private readonly IMapper _mapper;

        public MediaService(AppDbContext context, IMapper mapper) : base(context)
        {
            _mapper = mapper;
        }

        public async Task SyncAsync(string entityType, Guid entityId, List<UpsertMediaRequest> medias)
        {
            var existing = await GetQueryable()
                .Where(x => x.EntityType == entityType && x.EntityId == entityId)
                .ToListAsync();

            await DeleteAsync(
                existing.Where(x => !medias.Any(m => m.Url == x.Url))
            );

            var newEntities = new List<Media>();

            foreach (var (media, index) in medias.Select((m, i) => (m, i)))
            {
                var entity = existing.FirstOrDefault(x => x.Url == media.Url);

                if (entity == null)
                {
                    newEntities.Add(new Media
                    {
                        EntityType = entityType,
                        EntityId = entityId,
                        Url = media.Url,
                        MediaType = media.MediaType,
                        SortOrder = index
                    });
                }
                else
                {
                    entity.SortOrder = index;
                    entity.MediaType = media.MediaType;
                }
            }

            if (newEntities.Any())
            {
                await CreateAsync(newEntities);
            }
        }
    }
}
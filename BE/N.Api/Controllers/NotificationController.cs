using Microsoft.AspNetCore.Mvc;
using N.Api.Dto;
using N.Service.Common;
using N.Service.Core.Mapper;
using N.Service.NotificationService;
using N.Service.NotificationService.Dto;
using N.Service.NotificationService.Request;

namespace N.Controllers
{
    [Route("api/[controller]")]
    public class NotificationController : HinetController
    {
        private readonly INotificationService _notificationService;
        private readonly IMapper _mapper;
        private readonly ILogger<NotificationController> _logger;

        public NotificationController(
            INotificationService notificationService,
            IMapper mapper,
            ILogger<NotificationController> logger
            )
        {
            this._notificationService = notificationService;
            this._mapper = mapper;
            _logger = logger;
        }

        [HttpGet("Get/{id}")]
        public async Task<DataResponse<NotificationDto>> Get(Guid id)
        {
            var data = await _notificationService.GetDto(id);
            return new DataResponse<NotificationDto> { Data = data, Status = true };
        }

        [HttpPost("GetList")]
        public async Task<DataResponse<PagedList<NotificationDto>>> GetList([FromBody] NotificationSearch search)
        {
            var data = await _notificationService.GetData(search);
            return new DataResponse<PagedList<NotificationDto>> { Data = data, Status = true };
        }

        [HttpPost("GetNotification")]
        public async Task<DataResponse<PagedList<NotificationDto>>> GetNotification([FromBody] NotificationSearch search)
        {
            search.ToUser = UserId;
            var data = await _notificationService.GetData(search);
            return new DataResponse<PagedList<NotificationDto>> { Data = data, Status = true };
        }

        [HttpGet("MarkAsRead/{id}")]
        public async Task<DataResponse> MarkAsRead(Guid id)
        {
            var obj = await _notificationService.GetDto(id);
            if (obj != null)
            {
                obj.IsRead = true;
                await _notificationService.UpdateAsync(obj);
            }
            return DataResponse.Success("Cập nhật trạng thái thông báo");
        }

        [HttpPost("GetUnreadCount")]
        public async Task<DataResponse<PagedList<NotificationDto>>> GetUnreadCount([FromBody] NotificationSearch search)
        {
            search.ToUser = UserId;
            search.IsRead = false;
            var data = await _notificationService.GetData(search);
            return DataResponse<PagedList<NotificationDto>>.Success(data);
        }
    }
}
using Microsoft.EntityFrameworkCore;
using N.Model;
using N.Model.Entities;
using N.Service.Common;
using N.Service.Common.Service;
using N.Service.Dto;
using N.Service.NotificationService.Dto;
using N.Service.NotificationService.Request;

namespace N.Service.NotificationService
{
    public class NotificationService : Service<Notification>, INotificationService
    {
        public NotificationService(
            AppDbContext context) : base(context)
        {
        }

        public async Task<PagedList<NotificationDto>> GetData(NotificationSearch search)
        {
            var query = from q in GetQueryable()
                        join users in _context.Users
                        on q.FromUser equals users.Id into userGroup
                        from user in userGroup.DefaultIfEmpty()
                        select new NotificationDto
                        {
                            Id = q.Id,
                            FromUser = q.FromUser,
                            FromUserName = user.Name ?? "",
                            ToUser = q.ToUser,
                            Message = q.Message,
                            Link = q.Link,
                            Type = q.Type,
                            DonViId = q.DonViId,
                            ItemType = q.ItemType,
                            SendToFrontEndUser = q.SendToFrontEndUser,
                            IsRead = q.IsRead,
                            CreatedDate = q.CreatedDate,
                            ItemId = q.ItemId,
                            Email = q.Email,
                            LoaiThongBao = q.LoaiThongBao,
                            ProductId = q.ProductId,
                            ProductName = q.ProductName,
                            TieuDe = q.TieuDe,
                            NoiDung = q.NoiDung,
                            FileDinhKem = q.FileDinhKem,
                            IsXuatBan = q.IsXuatBan,
                            CreatedId = q.CreatedId,
                            UpdatedId = q.UpdatedId,
                            IsDisplay = q.IsDisplay,
                            ItemName = q.ItemName,
                            IsDeleted = q.IsDeleted,
                            CreatedBy = q.CreatedBy,
                            UpdatedBy = q.UpdatedBy,
                            DeletedId = q.DeletedId,
                            UpdatedDate = q.UpdatedDate,
                            DeletedDate = q.DeletedDate,
                        };

            if (search != null)
            {
                if (search.ToUser != null)
                    query = query.Where(x => x.ToUser != null && x.ToUser == search.ToUser);

                if (search.FromUser != null)
                    query = query.Where(x => x.FromUser != null && x.FromUser == search.FromUser);

                if (!string.IsNullOrEmpty(search.FromUserName))
                    query = query.Where(x => x.FromUserName.ToLower().Contains(search.FromUserName.Trim().ToLower()));

                if (!string.IsNullOrEmpty(search.Message))
                    query = query.Where(x => x.Message.ToLower().Contains(search.Message.Trim().ToLower()));

                if (search.FromDate != null)
                    query = query.Where(x => x.CreatedDate >= search.FromDate);

                if (search.ToDate != null)
                    query = query.Where(x => x.CreatedDate <= search.ToDate);

                if (search.IsRead != null)
                    query = query.Where(x => x.IsRead == search.IsRead);
            }

            query = query.OrderByDescending(x => x.CreatedDate);
            return await PagedList<NotificationDto>.CreateAsync(query, search);
        }

        public async Task<NotificationDto> GetDto(Guid id)
        {
            var item = await (from q in GetQueryable().Where(x => x.Id == id)
                              select new NotificationDto
                              {
                                  ItemId = q.ItemId,
                                  CreatedId = q.CreatedId,
                                  UpdatedId = q.UpdatedId,
                                  FromUser = q.FromUser,
                                  ToUser = q.ToUser,
                                  Message = q.Message,
                                  Link = q.Link,
                                  Type = q.Type,
                                  DonViId = q.DonViId,
                                  ItemType = q.ItemType,
                                  IsDisplay = q.IsDisplay,
                                  SendToFrontEndUser = q.SendToFrontEndUser,
                                  ItemName = q.ItemName,
                                  Email = q.Email,
                                  LoaiThongBao = q.LoaiThongBao,
                                  ProductId = q.ProductId,
                                  ProductName = q.ProductName,
                                  TieuDe = q.TieuDe,
                                  NoiDung = q.NoiDung,
                                  FileDinhKem = q.FileDinhKem,
                                  IsXuatBan = q.IsXuatBan,
                                  IsRead = q.IsRead,
                                  IsDeleted = q.IsDeleted,
                                  Id = q.Id,
                                  CreatedBy = q.CreatedBy,
                                  UpdatedBy = q.UpdatedBy,
                                  DeletedId = q.DeletedId,
                                  CreatedDate = q.CreatedDate,
                                  UpdatedDate = q.UpdatedDate,
                                  DeletedDate = q.DeletedDate,
                              }).FirstOrDefaultAsync();

            return item ?? throw new Exception("Notification not found for ID: " + id);
        }

        public async Task<bool> CreateNhacNho(Notification newNoTi)
        {
            if (newNoTi == null)
                throw new Exception("Notification object is null");

            var idHoSoDonViKeKhai = newNoTi.ItemId;
            if (idHoSoDonViKeKhai == null)
                throw new Exception("ItemId is required for notification");

            newNoTi.IsRead = false;
            newNoTi.ItemName = "";
            newNoTi.Type = "";

            try
            {
                await CreateAsync(newNoTi);
                return true;
            }
            catch (Exception ex)
            {
                throw new Exception("Failed to create notification: " + ex.Message);
            }
        }

        public async Task<PagedList<NotificationDto>> GetNotification(Guid? id, int size = 20)
        {
            var query = from q in GetQueryable().Where(x => x.IsRead != true && x.ToUser == id)
                        join users in _context.Users
                        on q.FromUser equals users.Id into userGroup
                        from user in userGroup.DefaultIfEmpty()
                        select new NotificationDto
                        {
                            Id = q.Id,
                            FromUser = q.FromUser,
                            FromUserName = user.Name ?? "",
                            ToUser = q.ToUser,
                            Message = q.Message,
                            Link = q.Link,
                            Type = q.Type,
                            DonViId = q.DonViId,
                            ItemType = q.ItemType,
                            SendToFrontEndUser = q.SendToFrontEndUser,
                            IsRead = q.IsRead,
                            Email = q.Email,
                            LoaiThongBao = q.LoaiThongBao,
                            ProductId = q.ProductId,
                            ProductName = q.ProductName,
                            TieuDe = q.TieuDe,
                            NoiDung = q.NoiDung,
                            FileDinhKem = q.FileDinhKem,
                            IsXuatBan = q.IsXuatBan,
                            CreatedDate = q.CreatedDate,
                            ItemId = q.ItemId,
                            CreatedId = q.CreatedId,
                            UpdatedId = q.UpdatedId,
                            IsDisplay = q.IsDisplay,
                            ItemName = q.ItemName,
                            IsDeleted = q.IsDeleted,
                            CreatedBy = q.CreatedBy,
                            UpdatedBy = q.UpdatedBy,
                            DeletedId = q.DeletedId,
                            UpdatedDate = q.UpdatedDate,
                            DeletedDate = q.DeletedDate,
                        };

            query = query.OrderByDescending(x => x.CreatedDate);
            var search = new SearchBase
            {
                PageIndex = 1,
                PageSize = size,
            };
            return await PagedList<NotificationDto>.CreateAsync(query, search);
        }

        public async Task SendNotification(Guid toUser, string link, string message, bool isRead = false)
        {
            var noti = new Notification
            {
                ToUser = toUser,
                Link = link,
                Message = message,
                IsRead = false,
                TieuDe = message,
                NoiDung = message,
            };
            await this.CreateAsync(noti);
        }
    }
}
using Microsoft.EntityFrameworkCore;
using N.Model;
using N.Model.Entities;
using N.Service.Common;
using N.Service.Common.Service;
using N.Service.RoleOperationService.Dto;
using N.Service.RoleOperationService.Request;

namespace N.Service.RoleOperationService
{
    public class RoleOperationService : Service<RoleOperation>, IRoleOperationService
    {
        public RoleOperationService(AppDbContext context) : base(context)
        {
        }

        public async Task<PagedList<RoleOperationDto>> GetData(RoleOperationSearchRequest search)
        {
            try
            {
                var query = from q in GetQueryable()
                            select new RoleOperationDto
                            {
                                CreatedId = q.CreatedId,
                                UpdatedId = q.UpdatedId,
                                RoleId = q.RoleId,
                                IsAccess = q.IsAccess,
                                OperationId = q.OperationId,
                                CreatedBy = q.CreatedBy,
                                UpdatedBy = q.UpdatedBy,
                                IsDeleted = q.IsDeleted,
                                DeletedId = q.DeletedId,
                                CreatedDate = q.CreatedDate,
                                UpdatedDate = q.UpdatedDate,
                                DeletedDate = q.DeletedDate,
                                Id = q.Id,
                            };

                query = query.OrderByDescending(x => x.CreatedDate);
                return await PagedList<RoleOperationDto>.CreateAsync(query, search);
            }
            catch (Exception ex)
            {
                throw new Exception("Failed to retrieve role operation data: " + ex.Message);
            }
        }

        public async Task<List<RoleOperationViewModel>> GetOperationByRoleId(Guid? id)
        {
            if (id == null)
                throw new Exception("Role ID is required");

            try
            {
                return await (from role in _context.Role.Where(x => x.Id == id)
                              join roleOperation in GetQueryable()
                              on role.Id equals roleOperation.RoleId
                              into roleOperationGr
                              from roleOperationData in roleOperationGr.DefaultIfEmpty()
                              join operation in _context.Operation
                              on roleOperationData.OperationId equals operation.Id
                              select new RoleOperationViewModel
                              {
                                  RoleId = role.Id,
                                  OperationId = operation.Id,
                                  IsAccess = roleOperationData.IsAccess == 1 ? true : false,
                                  RoleName = role.Name,
                                  OperationName = operation.Name
                              }).ToListAsync();
            }
            catch (Exception ex)
            {
                throw new Exception("Failed to retrieve operations by role ID: " + ex.Message);
            }
        }

        public async Task<RoleOperationDto> GetDto(Guid id)
        {
            try
            {
                var item = await (from q in GetQueryable().Where(x => x.Id == id)
                                  select new RoleOperationDto
                                  {
                                      CreatedId = q.CreatedId,
                                      UpdatedId = q.UpdatedId,
                                      RoleId = q.RoleId,
                                      IsAccess = q.IsAccess,
                                      OperationId = q.OperationId,
                                      CreatedBy = q.CreatedBy,
                                      UpdatedBy = q.UpdatedBy,
                                      IsDeleted = q.IsDeleted,
                                      DeletedId = q.DeletedId,
                                      CreatedDate = q.CreatedDate,
                                      UpdatedDate = q.UpdatedDate,
                                      DeletedDate = q.DeletedDate,
                                      Id = q.Id,
                                  }).FirstOrDefaultAsync();

                return item ?? throw new Exception("Role operation not found for ID: " + id);
            }
            catch (Exception ex)
            {
                throw new Exception("Failed to retrieve role operation DTO: " + ex.Message);
            }
        }

        public List<RoleOperation> GetByRoleId(Guid RoleId)
        {
            return GetQueryable().Where(x => x.RoleId == RoleId).ToList();
        }
    }
}
using Microsoft.EntityFrameworkCore;
using N.Model;
using N.Model.Entities;
using N.Service.AgencyService.Dto;
using N.Service.Common.Service;

namespace N.Service.AgencyService
{
    public class AgencyService : Service<AppUser>, IAgencyService
    {
        public AgencyService(AppDbContext context) : base(context)
        {
        }

        public async Task<string> RegisterAgentAsync(Guid userId)
        {
            var user = await GetByIdAsync(userId);
            if (user == null) throw new Exception("User not found");

            if (!string.IsNullOrEmpty(user.ReferralCode))
                return user.ReferralCode;

            // Generate unique code
            var code = "DL" + GenerateRandomString(6);
            while (await GetQueryable().AnyAsync(u => u.ReferralCode == code))
            {
                code = "DL" + GenerateRandomString(6);
            }

            user.ReferralCode = code;
            user.IsAgent = true;
            Update(user); 
            await _context.SaveChangesAsync();

            return code;
        }

        public async Task CalculateCommissionAsync(Guid orderId)
        {
            var order = await _context.DonHang.FirstOrDefaultAsync(x => x.Id == orderId);
            if (order == null || string.IsNullOrEmpty(order.ReferralCode)) return;

            // Find Agent
            var agent = await GetQueryable().FirstOrDefaultAsync(u => u.ReferralCode == order.ReferralCode);
            if (agent == null) return;

            // Calculate Commission (e.g. 10%) - Could be configurable
            decimal commissionRate = 0.1m;
            decimal commission = order.TongTien * commissionRate;

            // Update Order
            order.CommissionAmount = commission;

            // Update Agent Balance
            agent.SoDu += commission;
            
            // Log Transaction (Optional but recommended)
            // _context.LogGiaoDich.Add(...) 

            _context.Update(agent);
            _context.Update(order);
            await _context.SaveChangesAsync();
        }

        public async Task<AgentStatsDto> GetAgentStatsAsync(Guid userId)
        {
            var user = await GetByIdAsync(userId);
            if (user == null) throw new Exception("User not found");

            var myCode = user.ReferralCode;
            if (string.IsNullOrEmpty(myCode)) return new AgentStatsDto();

            var acceptedOrders = await _context.DonHang
                .Where(x => x.ReferralCode == myCode && x.TrangThai == "DaThanhToan") // Use constant if available
                .ToListAsync();

            var stats = new AgentStatsDto
            {
                ReferralCode = myCode,
                TotalOrders = acceptedOrders.Count,
                TotalSales = acceptedOrders.Sum(x => x.TongTien),
                TotalCommission = acceptedOrders.Sum(x => x.CommissionAmount),
                History = acceptedOrders.Select(x => new CommissionHistoryDto
                {
                    Date = x.CreatedDate,
                    OrderCode = x.MaDonHang,
                    Amount = x.CommissionAmount,
                    Status = "Success"
                }).OrderByDescending(x => x.Date).ToList()
            };

            return stats;
        }

        private string GenerateRandomString(int length)
        {
            const string chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
            var random = new Random();
            return new string(Enumerable.Repeat(chars, length)
                .Select(s => s[random.Next(s.Length)]).ToArray());
        }
    }
}

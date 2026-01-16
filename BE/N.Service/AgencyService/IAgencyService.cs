using N.Service.AgencyService.Dto;

namespace N.Service.AgencyService
{
    public interface IAgencyService
    {
        Task<string> RegisterAgentAsync(Guid userId);
        Task CalculateCommissionAsync(Guid orderId);
        Task<AgentStatsDto> GetAgentStatsAsync(Guid userId);
    }
}

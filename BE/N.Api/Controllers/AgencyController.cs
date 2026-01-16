using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using N.Service.AgencyService;
using N.Service.AgencyService.Dto;
using N.Api.Hellper; // Assuming helper namespace for getting user ID

namespace N.Api.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    [Authorize]
    public class AgencyController : ControllerBase
    {
        private readonly IAgencyService _agencyService;

        public AgencyController(IAgencyService agencyService)
        {
            _agencyService = agencyService;
        }

        [HttpPost("register")]
        public async Task<IActionResult> Register()
        {
            // Assuming we have a helper to get UserId from Claims, or use User.Identity
            // But strict implementation might look like:
            var userIdStr = User.FindFirst("Id")?.Value; 
            if (string.IsNullOrEmpty(userIdStr)) userIdStr = User.FindFirst(System.Security.Claims.ClaimTypes.NameIdentifier)?.Value;
            
            if (!Guid.TryParse(userIdStr, out Guid userId))
                 return Unauthorized();

            var code = await _agencyService.RegisterAgentAsync(userId);
            return Ok(new { ReferralCode = code });
        }

        [HttpGet("stats")]
        public async Task<ActionResult<AgentStatsDto>> GetStats()
        {
             var userIdStr = User.FindFirst("Id")?.Value; 
            if (string.IsNullOrEmpty(userIdStr)) userIdStr = User.FindFirst(System.Security.Claims.ClaimTypes.NameIdentifier)?.Value;
            
            if (!Guid.TryParse(userIdStr, out Guid userId))
                 return Unauthorized();

            var stats = await _agencyService.GetAgentStatsAsync(userId);
            return Ok(stats);
        }
    }
}

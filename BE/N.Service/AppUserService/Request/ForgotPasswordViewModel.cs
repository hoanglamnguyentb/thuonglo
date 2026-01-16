using System.ComponentModel.DataAnnotations;

namespace N.Service.AppUserService.Request
{
    public class ForgotPasswordViewModel
    {
        [Required]
        public string? UserName { get; set; }

        [Required]
        public string? Email { get; set; }

        public string? Url { get; set; }
    }
}
using System.ComponentModel.DataAnnotations;

namespace N.Service.MediaService.Request
{
    public class UpsertMediaRequest
    {
        [Required]
        public string Url { get; set; } = null!;

        [Required]
        public string MediaType { get; set; } = null!;

        public int SortOrder { get; set; }
    }
}
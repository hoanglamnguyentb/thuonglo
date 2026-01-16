using N.Service.DM_DuLieuDanhMucService.Dto;

namespace N.Service.DM_NhomDanhMucService.Dto
{
    public class DanhMucDto
    {
        public Guid Id { get; set; }
        public string? GroupName { get; set; }
        public string? GroupCode { get; set; }
        public long? Priority { get; set; }
        public List<DuLieuDanhMucDto>? ListDuLieuDanhMuc { get; set; }
    }
}
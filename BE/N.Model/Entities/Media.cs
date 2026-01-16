namespace N.Model.Entities
{
    public class Media : AuditableEntity
    {
        public string? EntityType { get; set; }
        public Guid EntityId { get; set; }
        public string? Url { get; set; }
        public string? MediaType { get; set; }
        public int SortOrder { get; set; }
    }
}
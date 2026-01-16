using N.Model.Entities;

namespace N.Service.OperationService.Dto
{
    public class OperationDto : Operation
    {
        public string TrangThaiHienThi { get; set; }
        public bool IsAccess { get; set; }
    }

    public class ModuleMenuDTO : Module
    {
        public List<OperationDto>? ListOperation { get; set; }
    }
}
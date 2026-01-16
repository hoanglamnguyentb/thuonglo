using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using N.Api.Dto;
using N.Api.Hellper;
using N.Service.Core.Mapper;

namespace N.Controllers
{
    [Route("api/[controller]")]
    public class CommonController : HinetController
    {
        private readonly ILogger<AccountController> _logger;
        private readonly IMapper _mapper;

        public CommonController(
            ILogger<AccountController> logger,
            IMapper mapper)
        {
            _logger = logger;
            _mapper = mapper;
        }

        [HttpPost("Upload")]
        [AllowAnonymous]
        public async Task<DataResponse<List<string>>> Upload(List<IFormFile> files)
        {
            if (files == null || files.Count == 0)
                return DataResponse<List<string>>.False("Không có file");

            var result = new List<string>();
            var folder = "pictures";

            foreach (var file in files)
            {
                if (file.Length == 0) continue;

                // Validate image
                if (!file.ContentType.StartsWith("image/"))
                    continue;

                //if (file.Length > 2 * 1024 * 1024)
                //    continue;

                var path = FileHelper.UploadFile(file, folder);

                if (!string.IsNullOrEmpty(path))
                    result.Add(path);
            }

            if (!result.Any())
                return DataResponse<List<string>>.False("Không upload được file nào");

            return DataResponse<List<string>>.Success(result);
        }

        [HttpDelete("DeleteFile")]
        public DataResponse<bool> DeleteFile([FromQuery] string filePath)
        {
            if (!filePath.StartsWith("uploads/"))
                return DataResponse<bool>.False("Path không hợp lệ");

            if (string.IsNullOrEmpty(filePath))
                return DataResponse<bool>.False("Đường dẫn file không hợp lệ");

            FileHelper.DeleteFile(filePath);

            return DataResponse<bool>.Success(true);
        }
    }
}
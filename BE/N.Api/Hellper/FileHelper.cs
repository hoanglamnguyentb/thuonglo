namespace N.Api.Hellper
{
    public class FileHelper
    {
        private const string BASE_PATH = "wwwroot/uploads";
        private const string DEFAULT_UPLOAD_FOLDER = "files";

        public static string? UploadFile(IFormFile file, string folderName = "")
        {
            try
            {
                if (file == null || file.Length == 0)
                {
                    return null;
                }

                if (string.IsNullOrEmpty(folderName))
                {
                    folderName = DEFAULT_UPLOAD_FOLDER;
                }

                var directoryPath = Path.Combine(
                    Directory.GetCurrentDirectory(),
                    BASE_PATH,
                    folderName
                );

                if (!Directory.Exists(directoryPath))
                {
                    Directory.CreateDirectory(directoryPath);
                }

                var fileName = $"{Guid.NewGuid()}_{Path.GetFileName(file.FileName)}";
                var filePath = Path.Combine(directoryPath, fileName);

                using (var stream = new FileStream(filePath, FileMode.Create))
                {
                    file.CopyTo(stream);
                }

                var relativePathToSave = $"uploads/{folderName}/{fileName}"
                    .Replace("\\", "/");

                return relativePathToSave;
            }
            catch
            {
                return null;
            }
        }

        public static void DeleteFile(string relativePath)
        {
            var fullPath = GetFullPath(relativePath);
            if (!string.IsNullOrEmpty(fullPath))
            {
                try
                {
                    File.Delete(fullPath);
                }
                catch
                {
                }
            }

            return;
        }

        public static string GetFullPath(string relativePath)
        {
            if (string.IsNullOrEmpty(relativePath))
            {
                return string.Empty;
            }
            if (relativePath.StartsWith("uploads/", StringComparison.OrdinalIgnoreCase) ||
                relativePath.StartsWith("uploads\\", StringComparison.OrdinalIgnoreCase))
            {
                relativePath = relativePath.Substring("uploads/".Length);
            }

            var fullPath = Path.Combine(Directory.GetCurrentDirectory(), BASE_PATH,
                relativePath.TrimStart('/', '\\').Replace("/", Path.DirectorySeparatorChar.ToString()));
            if (File.Exists(fullPath))
            {
                return fullPath;
            }
            return string.Empty;
        }
    }
}
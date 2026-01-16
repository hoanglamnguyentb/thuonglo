using System.Net;
using System.Text.RegularExpressions;

namespace N.Api.Hellper
{
    public class FacebookHelper
    {
        public static async Task<FacebookProfileInfoDto?> GetProfileInfoAsync(string facebookUrl)
        {
            if (string.IsNullOrWhiteSpace(facebookUrl))
                return null;

            try
            {
                using var httpClient = new HttpClient
                {
                    Timeout = TimeSpan.FromSeconds(10)
                };

                httpClient.DefaultRequestHeaders.UserAgent.ParseAdd(
                    "Mozilla/5.0 (Windows NT 10.0; Win64; x64)");

                httpClient.DefaultRequestHeaders.Accept.ParseAdd(
                    "text/html,application/xhtml+xml");

                var html = await httpClient.GetStringAsync(facebookUrl);

                return new FacebookProfileInfoDto
                {
                    Uid = ExtractUid(html),
                    AssociatedPageId = ExtractAssociatedPageId(html),
                    ProfilePicture = ExtractProfilePicture(html),
                    DisplayName = ExtractDisplayName(html)
                };
            }
            catch
            {
                return null;
            }
        }

        private static string? ExtractUid(string html)
        {
            var regexList = new[]
            {
                @"fb:\/\/profile\/(\d+)",
                @"\""userID\"":\""(\d+)\""",
                @"profile_id=(\d+)",
                @"\""profile_id\"":(\d+)"
            };

            return MatchByRegexList(html, regexList);
        }

        private static string? ExtractAssociatedPageId(string html)
        {
            var regexList = new[]
            {
                @"\""associated_page_id\"":\""(\d+)\""",
                @"\""associated_page_id\"":(\d+)",
                @"associated_page_id=(\d+)"
            };

            return MatchByRegexList(html, regexList);
        }

        private static string? ExtractProfilePicture(string html)
        {
            html = WebUtility.HtmlDecode(html);

            var match = Regex.Match(
                html,
                @"<meta\s+name=""twitter:image""\s+content=""([^""]+)""",
                RegexOptions.IgnoreCase);

            return match.Success ? match.Groups[1].Value : null;
        }

        private static string? ExtractDisplayName(string html)
        {
            html = WebUtility.HtmlDecode(html);

            var match = Regex.Match(
                html,
                @"<meta\s+name=""twitter:image:alt""\s+content=""([^""]+)""",
                RegexOptions.IgnoreCase);

            return match.Success ? match.Groups[1].Value : null;
        }

        private static string? MatchByRegexList(string html, IEnumerable<string> regexList)
        {
            foreach (var pattern in regexList)
            {
                var match = Regex.Match(
                    html,
                    pattern,
                    RegexOptions.IgnoreCase | RegexOptions.Singleline);

                if (match.Success && match.Groups.Count > 1)
                    return match.Groups[1].Value;
            }

            return null;
        }
    }

    public class FacebookProfileInfoDto
    {
        public string? Uid { get; set; }
        public string? AssociatedPageId { get; set; }
        public string? ProfilePicture { get; set; }
        public string? DisplayName { get; set; }
    }

    public class FacebookProfileTestRequest
    {
        public string FacebookUrl { get; set; } = null!;
    }

    public class FacebookProfileTestResponse
    {
        public string? Uid { get; set; }
        public string? AssociatedPageId { get; set; }
    }
}

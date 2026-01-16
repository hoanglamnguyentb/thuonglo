namespace N.Api.Hellper
{
    public static class CodeGenerator
    {
        private const string Chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";

        public static string Generate(int length = 8)
        {
            var random = Random.Shared;

            return new string(
                Enumerable.Range(0, length)
                    .Select(_ => Chars[random.Next(Chars.Length)])
                    .ToArray()
            );
        }
    }
}
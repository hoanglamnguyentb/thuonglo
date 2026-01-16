using System.Security.Cryptography;

namespace N.Service.Core.Generator
{
    public class Generator
    {
        public static string Base64FromBytes(int length)
        {
            var randomNumber = new byte[length];
            using var rng = RandomNumberGenerator.Create();
            rng.GetBytes(randomNumber);
            return Convert.ToBase64String(randomNumber);
        }
    }
}
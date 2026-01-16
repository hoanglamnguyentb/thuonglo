using N.Service.Common.Service;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace N.Service.AesEncryptionService
{
    public interface IEncryptionService 
    {
        string Encrypt(string plainText);
        string Decrypt(string cipherText);
    }
}

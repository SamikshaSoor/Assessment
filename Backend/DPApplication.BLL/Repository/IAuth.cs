using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using DPApplication.BLL.Models;

namespace DPApplication.BLL.Repository
{
    public interface IAuth
    {
        Task<ResponseModel<string>> LoginAsync(LoginModel loginModel);
        Task LogErrorAsync(string errorMessage, string source);


    }
}

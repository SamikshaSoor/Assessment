using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace DPApplication.BLL.Models
{
    public class ResponseModel
    {
        public string ErrorCode { get; set; }
        public string? ErrorMessage { get; set; }
        public bool IsSucced { get; set; }
    }
    public class ResponseModel<T> : ResponseModel
    {
        public T? Result { get; set; }
    }
}

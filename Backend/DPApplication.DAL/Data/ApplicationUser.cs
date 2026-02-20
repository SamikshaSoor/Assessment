using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using Microsoft.AspNetCore.Identity;

namespace DPApplication.DAL.Data
{
    public class ApplicationUser : IdentityUser<Guid>
    {
        public string First_Name { get; set; } = null!;
        public string Last_Name { get; set; } = null!;
        public DateTime? CreatedAt { get; set; }
        public DateTime? UpdatedAt { get; set; }
        public bool IsActive { get; set; }

    }    
}

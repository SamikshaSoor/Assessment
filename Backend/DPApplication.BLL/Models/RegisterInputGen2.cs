using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace DPApplication.BLL.Models
{
    public class RegisterInputGen2
    {       
        public string FirstName { get; set; }  
        public string? LastName { get; set; }
        public string Specialization { get; set; }
        public int ExperienceYears { get; set; }
        public string LicenseNumber { get; set; }
        public string Email { get; set; }
        public string Password { get; set; }
        public string MobileNumber { get; set; }

    }

    public class DoctorResponseDto
    {
        public int Id { get; set; }
        public string FirstName { get; set; }
        public string? LastName { get; set; }
        public string Email { get; set; }
        public string MobileNumber { get; set; }
        public string Specialization { get; set; }
        public int ExperienceYears { get; set; }
        public string LicenseNumber { get; set; }
        public bool IsActive { get; set; }
        public DateTime CreatedAt { get; set; }
        public DateTime? UpdateaAt { get; set; }
    }

    public class UpdateDoctorDto
    {
        public int Id { get; set; }
        public string Specialization { get; set; }
        public int ExperienceYears { get; set; }
        public string LicenseNumber { get; set; }       
    }

}

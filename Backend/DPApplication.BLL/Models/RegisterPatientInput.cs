using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace DPApplication.BLL.Models
{
    public class RegisterPatientInput
    {
        public string FirstName { get; set; }
        public string? LastName { get; set; }
        public string Email { get; set; } = null!;
        public string MobileNumber { get; set; }
        public string Password { get; set; } = null!;
        public DateOnly DateOfBirth { get; set; }
        public string Gender { get; set; } = null!;
        public string? BloodGroup { get; set; }
    }

    public class PatientResponseDto
    {
        public int Id { get; set; }
        public string FirstName { get; set; }
        public string? LastName { get; set; }
        public string Email { get; set; }
        public string MobileNumber { get; set; }
        public DateOnly DateOfBirth { get; set; }
        public string Gender { get; set; } = null!;
        public string? BloodGroup { get; set; }
        public bool IsActive { get; set; }
        public DateTime CreatedAt { get; set; }
        public DateTime? UpdateaAt { get; set; }
    }

    public class UpdatePatientDto
    {
        public int Id { get; set; }     
        public DateTime? DateOfBirth { get; set; }
        public string? Gender { get; set; }
        public string? BloodGroup { get; set; }      
    }

    public class CreateMedicalReportInput
    {
        public int AppointmentId { get; set; }

        public string Diagnosis { get; set; } = string.Empty;

        public string Prescription { get; set; } = string.Empty;

        public string? Remarks { get; set; }
    }

    public class UpdateMedicalReportInput
    {
        public int Id { get; set; } 

        public string? Diagnosis { get; set; }

        public string? Prescription { get; set; }

        public string? Remarks { get; set; }
    }

}

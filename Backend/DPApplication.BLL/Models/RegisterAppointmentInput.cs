using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace DPApplication.BLL.Models
{
    public class RegisterAppointmentInput
    {
        [Required]
        public int DoctorId { get; set; }

        [Required]
        public int PatientId { get; set; }

        [Required]
        public DateTime AppointmentDate { get; set; }

        [MaxLength(500)]
        public string? Notes { get; set; }
    }

    public class RegisterAppointmentInputGen2
    {
        public int DoctorId { get; set; }
        public int PatientId { get; set; }
        public string? status { get; set; }

    }

    public class UpdateAppointmentInput
    {
        public int Id { get; set; }
        public DateTime? AppointmentDate { get; set; }
        public string? Status { get; set; } 
        public string? Notes { get; set; }
    }

    public class AppointmentDto
    {
        public int Id { get; set; }
        public int DoctorId { get; set; }
        public string DoctorName { get; set; }      
        public int PatientId { get; set; }
        public string PatientName { get; set; }    
        public DateTime AppointmentDate { get; set; }
        public string Status { get; set; }
        public string? Notes { get; set; }
        public DateTime CreatedAt { get; set; }
    }
}

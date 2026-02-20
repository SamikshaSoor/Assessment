using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using DPApplication.BLL.Models;
using DPApplication.DAL.Entities;

namespace DPApplication.BLL.Repository
{
    public interface IMedical
    {
        Task<ResponseModel<bool>> CreateMedicalReportAsync(CreateMedicalReportInput model);
        Task<ResponseModel<bool>> UpdateMedicalReportAsync(UpdateMedicalReportInput model);
        Task<ResponseModel<MedicalReport>> GetReportByAppointmentIdAsync(int appointmentId);
        Task<ResponseModel<MedicalReport>> GetMedicalReportByIdAsync(int id);
    }
}

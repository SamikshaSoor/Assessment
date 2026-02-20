using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using DPApplication.BLL.Models;

namespace DPApplication.BLL.Repository
{
    public interface IAppointment
    {
        Task<ResponseModel<bool>> RegisterAppointmentAsync(RegisterAppointmentInput model);
        Task<ResponseModel<List<AppointmentDto>>> GetAppointmentsAsync(int? doctorId, int? patientId, string? status);
        Task<ResponseModel<string>> UpdateAppointmentAsync(UpdateAppointmentInput model);
        Task<ResponseModel<string>> CancelAppointmentAsync(int id);
        Task<ResponseModel<string>> ApproveAppointmentAsync(int id);
        Task<ResponseModel<string>> CompleteAppointmentAsync(int id);
        Task<ResponseModel<List<AppointmentDto>>> GetAllAppointmentsAsync();

    }
}

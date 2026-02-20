using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using DPApplication.BLL.Models;

namespace DPApplication.BLL.Repository
{
    public interface IPatient
    {
        Task<ResponseModel<bool>> RegisterPatientAsync(RegisterPatientInput model);
        Task<ResponseModel<List<PatientResponseDto>>> GetAllPatientAsync();
        Task<ResponseModel<PatientResponseDto>> GetPatientDetailByIdAsync(int id);
        Task<ResponseModel<bool>> DeletePatientDetailAsync(int id);
        Task<ResponseModel<bool>> UpdatePatientDetailsAsync(UpdatePatientDto model);
    }
}

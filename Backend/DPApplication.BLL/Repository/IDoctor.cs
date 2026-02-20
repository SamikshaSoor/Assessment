using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using DPApplication.BLL.Models;

namespace DPApplication.BLL.Repository
{
    public interface IDoctor
    {
        Task<ResponseModel<bool>> RegisterDoctorAsync(RegisterInputGen2 model);
        Task<ResponseModel<List<DoctorResponseDto>>> GetAllDoctorsAsync();
        Task<ResponseModel<DoctorResponseDto>> GetDoctorDetailByIdAsync(int id);
        Task<ResponseModel<bool>> DeleteDoctorDetailAsync(int id);
        Task<ResponseModel<bool>> UpdateDoctorDetailsAsync(UpdateDoctorDto model);
    }
}

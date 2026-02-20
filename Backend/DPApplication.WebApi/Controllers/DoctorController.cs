using DPApplication.BLL.Models;
using DPApplication.BLL.Repository;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;

namespace DPApplication.WebApi.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class DoctorController : ControllerBase
    {
        private readonly IDoctor _doctor;
        private readonly IConfiguration _config;

        public DoctorController(IDoctor doctor, IConfiguration config)
        {
            _doctor = doctor;
            _config = config;
        }

        [HttpPost("RegisterDoctor")]
        public async Task<IActionResult> RegisterDoctor([FromBody] RegisterInputGen2 model)
        {
            try
            {
                var response = await _doctor.RegisterDoctorAsync(model);

                if (response.IsSucced)
                    return Ok(response);

                return BadRequest(response);
            }
            catch (Exception ex)
            {
                return StatusCode(500, new ResponseModel<string>
                {
                    IsSucced = false,
                    ErrorMessage = "An internal server error occurred."
                });
            }
        }

        [HttpGet("GetAllDoctors")]
        public async Task<IActionResult> GetAllDoctors()
        {
            try
            {
                var response = await _doctor.GetAllDoctorsAsync();

                if (!response.IsSucced)
                    return BadRequest(response);

                return Ok(response);
            }
            catch (Exception ex)
            {
                return StatusCode(500, new ResponseModel<string>
                {
                    IsSucced = false,
                    ErrorMessage = "An internal server error occurred."
                });
            }
        }

        [Authorize(Roles = "Doctor")]
        [HttpGet("GetDoctorDetailById")]
        public async Task<IActionResult> GetDoctorDetailById(int Id)
        {
            try
            {
                var response = await _doctor.GetDoctorDetailByIdAsync(Id);

                if (!response.IsSucced)
                    return BadRequest(response);

                return Ok(response);
            }
            catch (Exception ex)
            {
                return StatusCode(500, new ResponseModel<string>
                {
                    IsSucced = false,
                    ErrorMessage = "An internal server error occurred."
                });
            }
        }

        [HttpDelete("DeleteDoctorDetail/{Id}")]
        public async Task<IActionResult> DeleteDoctorDetail(int Id)
        {            
            try
            {
                var result = await _doctor.DeleteDoctorDetailAsync(Id);

                if (result.IsSucced)
                    return Ok(result);

                return BadRequest(result);
            }
            catch (Exception ex)
            {
                return StatusCode(500, new ResponseModel<string>
                {
                    IsSucced = false,
                    ErrorMessage = "An internal server error occurred."
                });
            }
        }

        [Authorize(Roles = "Doctor")]
        [HttpPost("UpdateDoctorDetails")]
        public async Task<IActionResult> UpdateDoctorDetails([FromBody] UpdateDoctorDto model)
        {           
            try
            {
                var response = await _doctor.UpdateDoctorDetailsAsync(model);

                if (response.IsSucced)
                    return Ok(response);

                return BadRequest(response);
            }
            catch (Exception ex)
            {
                return StatusCode(500, new ResponseModel<string>
                {
                    IsSucced = false,
                    ErrorMessage = "An internal server error occurred."
                });
            }
        }

    }
}

using DPApplication.BLL.Models;
using DPApplication.BLL.Repository;
using DPApplication.DAL.Entities;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;

namespace DPApplication.WebApi.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class PatientController : ControllerBase
    {
        private readonly IPatient _patientservice;
        private readonly IConfiguration _config;

        public PatientController(IPatient patientservice, IConfiguration config)
        {
            _patientservice = patientservice;
            _config = config;
        }

        [HttpPost("RegisterPatient")]
        public async Task<IActionResult> RegisterDoctor([FromBody] RegisterPatientInput model)
        {         
            try
            {
                var response = await _patientservice.RegisterPatientAsync(model);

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


        [HttpGet("GetAllPatient")]
        public async Task<IActionResult> GetAllPatient()
        {
            try
            {
                var response = await _patientservice.GetAllPatientAsync();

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

        [Authorize(Roles = "Patient")]
        [HttpGet("GetPatientDetailById")]
        public async Task<IActionResult> GetPatientDetailById(int Id)
        {
            try
            {
                var response = await _patientservice.GetPatientDetailByIdAsync(Id);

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

        [HttpDelete("DeletePatientDetail/{Id}")]
        public async Task<IActionResult> DeletePatientDetail(int Id)
        {
            try
            {
                var result = await _patientservice.DeletePatientDetailAsync(Id);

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

        [Authorize(Roles = "Patient")]
        [HttpPost("UpdatePatientDetails")]
        public async Task<IActionResult> UpdatePatientDetails([FromBody] UpdatePatientDto model)
        {
            try
            {
                var response = await _patientservice.UpdatePatientDetailsAsync(model);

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

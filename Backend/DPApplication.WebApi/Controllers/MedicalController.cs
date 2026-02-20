using DPApplication.BLL.Models;
using DPApplication.BLL.Repository;
using DPApplication.BLL.Service;
using DPApplication.DAL.Entities;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;

namespace DPApplication.WebApi.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class MedicalController : ControllerBase
    {
        private readonly IMedical _medicalReportService;

        public MedicalController(IMedical medicalReportService)
        {
            _medicalReportService = medicalReportService;
        }

        [Authorize(Roles = "Doctor")]
        [HttpPost("CreateMedicalReport")]
        public async Task<IActionResult> CreateMedicalReport([FromBody] CreateMedicalReportInput model)
        {
            try
            {
                var response = await _medicalReportService.CreateMedicalReportAsync(model);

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

        [Authorize(Roles = "Doctor")]
        [HttpPost("UpdateMedicalReport")]
        public async Task<IActionResult> UpdateMedicalReport([FromBody] UpdateMedicalReportInput model)
        {
            try
            {
                var response = await _medicalReportService.UpdateMedicalReportAsync(model);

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

        [HttpGet("GetMedicalReportByAppointment/{appointmentId}")]
        public async Task<IActionResult> GetMedicalReportByAppointment(int appointmentId)
        {
            
            try
            {
                var response = await _medicalReportService.GetReportByAppointmentIdAsync(appointmentId);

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

        [HttpGet("GetMedicalReportById/{id}")]
        public async Task<IActionResult> GetMedicalReportById(int id)
        {
            try
            {
                var response = await _medicalReportService.GetMedicalReportByIdAsync(id);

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

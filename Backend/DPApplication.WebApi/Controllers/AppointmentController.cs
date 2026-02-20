using DPApplication.BLL.Models;
using DPApplication.BLL.Repository;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;

namespace DPApplication.WebApi.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class AppointmentController : ControllerBase
    {
        private readonly IAppointment _appointmentservice;
        private readonly IConfiguration _config;

        public AppointmentController(IAppointment appointmentservice, IConfiguration config)
        {
            _appointmentservice = appointmentservice;
            _config = config;
        }

        [HttpPost("RegisterAppointment")]
        public async Task<IActionResult> RegisterAppointment([FromBody] RegisterAppointmentInput model)
        {
            try
            {
                var response = await _appointmentservice.RegisterAppointmentAsync(model);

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

        [HttpPost("GetAppointments")]
        public async Task<IActionResult> GetAppointments([FromBody] RegisterAppointmentInputGen2 model)
        {
            try
            {
                var response = await _appointmentservice.GetAppointmentsAsync(model.DoctorId, model.PatientId, model.status);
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

        [HttpPost("UpdateAppointment")]
        public async Task<IActionResult> UpdateAppointment([FromBody] UpdateAppointmentInput model)
        {
            try
            {
                var response = await _appointmentservice.UpdateAppointmentAsync(model);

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

        [HttpPost("CancelAppointment/{id}")]
        public async Task<IActionResult> CancelAppointment(int id)
        {
            try
            {
                var response = await _appointmentservice.CancelAppointmentAsync(id);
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

        [HttpPost("ApproveAppointment/{id}")]
        public async Task<IActionResult> ApproveAppointment(int id)
        {
            try
            {
                var response = await _appointmentservice.ApproveAppointmentAsync(id);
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

        [HttpPost("CompleteAppointment/{id}")]
        public async Task<IActionResult> CompleteAppointment(int id)
        {
            try
            {
                var response = await _appointmentservice.CompleteAppointmentAsync(id);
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

        [HttpGet("GetAllAppointments")]
        public async Task<IActionResult> GetAllAppointments()
        {
            try
            {
                var response = await _appointmentservice.GetAllAppointmentsAsync();

                if (response.IsSucced)
                    return Ok(response);

                return BadRequest(response);
            }
            catch (Exception)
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

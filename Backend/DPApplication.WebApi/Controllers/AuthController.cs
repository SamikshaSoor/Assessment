using System.Net;
using DPApplication.BLL.Models;
using DPApplication.BLL.Repository;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;

namespace DPApplication.WebApi.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class AuthController : ControllerBase
    {
        private readonly IAuth authService;
        private readonly IConfiguration _config;

        public AuthController(IAuth authService, IConfiguration config)
        {
            this.authService = authService;
            _config = config;
        }

        [AllowAnonymous]
        [HttpPost("login")]
        public async Task<IActionResult> Login([FromBody] LoginModel loginModel)
        {
            var response = await authService.LoginAsync(loginModel);
            if (!response.IsSucced)
            {
                return Unauthorized(new { message = response.ErrorMessage });
            }

            return Ok(new
            {
                token = response.Result,
                message = response.ErrorMessage
            });
        }      
    }
}

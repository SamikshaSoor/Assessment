using System;
using System.Collections.Generic;
using System.IdentityModel.Tokens.Jwt;
using System.Linq;
using System.Security.Claims;
using System.Text;
using System.Threading.Tasks;
using DPApplication.BLL.Models;
using DPApplication.BLL.Repository;
using DPApplication.DAL.Data;
using DPApplication.DAL.Entities;
using DPApplication.DAL.UnitOFWork;
using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Configuration;
using Microsoft.IdentityModel.Tokens;

namespace DPApplication.BLL.Service
{
    public class AuthImplementation : IAuth
    {
        private readonly UserManager<ApplicationUser> _userManager;
        private readonly IConfiguration _configuration;
        private readonly RoleManager<IdentityRole<Guid>> _roleManager;
        private readonly IGenericRepository<ErrorLog> _errorRepository;


        public AuthImplementation(
            UserManager<ApplicationUser> userManager, IConfiguration configuration, RoleManager<IdentityRole<Guid>> roleManager,
            IGenericRepository<ErrorLog> errorRepository)
        {
            _userManager = userManager;
            _configuration = configuration;
            _roleManager = roleManager;
            _errorRepository = errorRepository;
        }

        
        public async Task<ResponseModel<string>> LoginAsync(LoginModel loginModel)
        {
            var response = new ResponseModel<string>();

            try
            {
                var user = await _userManager.FindByEmailAsync(loginModel.Email);

                if (user == null)
                {
                    response.IsSucced = false;
                    response.ErrorMessage = "Invalid email or password.";
                    return response;
                }

                if (!user.IsActive)
                {
                    response.IsSucced = false;
                    response.ErrorMessage = "Your account is inactive. Please contact support.";
                    return response;
                }

                if (!await _userManager.CheckPasswordAsync(user, loginModel.Password))
                {
                    response.IsSucced = false;
                    response.ErrorMessage = "Invalid email or password.";
                    return response;
                }

                var authClaims = new List<Claim>
        {
            new Claim(ClaimTypes.Name, user.UserName ?? string.Empty),
            new Claim(ClaimTypes.NameIdentifier, user.Id.ToString()), // ✅ FIX
            new Claim(JwtRegisteredClaimNames.Jti, Guid.NewGuid().ToString())
        };

                var userRoles = await _userManager.GetRolesAsync(user);
                foreach (var role in userRoles)
                {
                    authClaims.Add(new Claim(ClaimTypes.Role, role));
                }

                var token = GenerateJwtToken(authClaims);

                response.Result =
                    new JwtSecurityTokenHandler().WriteToken(token);

                response.IsSucced = true;
                response.ErrorMessage = "Login successful.";
            }
            catch (Exception ex)
            {
                response.IsSucced = false;
                response.ErrorMessage = ex.Message;
            }

            return response;
        }

        private JwtSecurityToken GenerateJwtToken(List<Claim> authClaims)
        {
            var authSigningKey = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(_configuration["Authentication:Jwt:Key"]));

            var token = new JwtSecurityToken(
                issuer: _configuration["Authentication:Jwt:Issuer"],
                audience: _configuration["Authentication:Jwt:Audience"],
                expires: DateTime.Now.AddHours(3),
                claims: authClaims,
                signingCredentials: new SigningCredentials(authSigningKey, SecurityAlgorithms.HmacSha256)
            );

            return token;
        }

        public async Task LogErrorAsync(string errorMessage, string source)
        {
            try
            {
                var error = new ErrorLog
                {
                    ErrorMessage = errorMessage,
                    Source = source,
                    ErrorDate = DateTime.Now
                };

                await _errorRepository.AddAsync(error); 
                await _errorRepository.SaveChangesAsync();
            }
            catch
            {
               
            }
        }

    }
}

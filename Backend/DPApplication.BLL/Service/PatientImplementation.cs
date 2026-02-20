using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using DPApplication.BLL.Models;
using DPApplication.BLL.Repository;
using DPApplication.DAL.Data;
using DPApplication.DAL.Entities;
using DPApplication.DAL.UnitOFWork;
using Microsoft.AspNetCore.Identity;
using Microsoft.Extensions.Configuration;

namespace DPApplication.BLL.Service
{
    public class PatientImplementation : IPatient
    {
        private readonly UserManager<ApplicationUser> _userManager;
        private readonly IConfiguration _configuration;
        private readonly RoleManager<IdentityRole<Guid>> _roleManager;
        private readonly IGenericRepository<Patient> _patientRepository;
        private readonly IAuth _authservice;

        public PatientImplementation(
            UserManager<ApplicationUser> userManager, IConfiguration configuration, RoleManager<IdentityRole<Guid>> roleManager,
            IGenericRepository<Patient> patientRepository, IAuth authservice)
        {
            _userManager = userManager;
            _configuration = configuration;
            _roleManager = roleManager;
            _patientRepository = patientRepository;
            _authservice = authservice;

        }

        private async Task<ResponseModel<ApplicationUser>> CreateAndAssignUserAsync(RegisterPatientInput model, UserRole role)
        {
            var response = new ResponseModel<ApplicationUser>();

            // 1️⃣ Check existing user
            var existingUser = await _userManager.FindByEmailAsync(model.Email);
            if (existingUser != null)
            {
                response.IsSucced = false;
                response.ErrorMessage = "Email already exists";
                return response;
            }

            // 2️⃣ Create user WITH REQUIRED FIELDS
            var user = new ApplicationUser
            {
                UserName = model.Email,
                Email = model.Email,
                First_Name = model.FirstName,
                Last_Name = model.LastName ?? string.Empty,
                IsActive = true,
                CreatedAt = DateTime.UtcNow
            };

            var result = await _userManager.CreateAsync(user, model.Password);

            if (!result.Succeeded)
            {
                response.IsSucced = false;
                response.ErrorMessage = string.Join(", ", result.Errors.Select(e => e.Description));
                return response;
            }

            // 3️⃣ Assign role
            var roleName = role.ToString();
            var roleAssignResult = await _userManager.AddToRoleAsync(user, roleName);

            if (!roleAssignResult.Succeeded)
            {
                response.IsSucced = false;
                response.ErrorMessage = string.Join(", ", roleAssignResult.Errors.Select(e => e.Description));
                return response;
            }

            response.IsSucced = true;
            response.Result = user;
            response.ErrorMessage = "User created successfully";
            return response;
        }

        public async Task<ResponseModel<bool>> RegisterPatientAsync(RegisterPatientInput model)
        {
            var response = new ResponseModel<bool>();
            try
            {                
                var userResponse = await CreateAndAssignUserAsync(
                    model,
                    UserRole.Patient
                );

                if (!userResponse.IsSucced)
                {
                    response.IsSucced = false;
                    response.ErrorMessage = userResponse.ErrorMessage;
                    return response;
                }

                var user = userResponse.Result;

                var patient = new Patient
                {
                    UserId = user.Id,
                    FirstName = user.First_Name,
                    LastName = user.Last_Name,
                    Email = user.Email,
                    MobileNumber = model.MobileNumber,
                    DateOfBirth = model.DateOfBirth,
                    Gender = model.Gender,
                    BloodGroup = model.BloodGroup,
                    IsActive = true,
                    CreatedAt = DateTime.Now
                };

                await _patientRepository.AddAsync(patient);
                await _patientRepository.SaveChangesAsync();

                response.IsSucced = true;
                response.Result = true;
                response.ErrorMessage = "Patient registered successfully";
            }
            catch (Exception ex)
            {
                await _authservice.LogErrorAsync(ex.ToString(), nameof(RegisterPatientAsync));
                response.IsSucced = false;
                response.ErrorMessage = ex.Message;
            }
            
            return response;
        }

        public async Task<ResponseModel<List<PatientResponseDto>>> GetAllPatientAsync()
        {
            var response = new ResponseModel<List<PatientResponseDto>>();

            try
            {
                var doctors = await _patientRepository.GetAllAsync();

                if (doctors == null || !doctors.Any())
                {
                    response.IsSucced = false;
                    response.ErrorMessage = "No patient found.";
                    return response;
                }

                response.Result = doctors.Select(d => new PatientResponseDto
                {
                    Id = d.Id,
                    FirstName = d.FirstName,
                    LastName = d.LastName,
                    MobileNumber = d.MobileNumber,
                    Email = d.Email,
                    DateOfBirth = d.DateOfBirth,
                    Gender = d.Gender,
                    BloodGroup = d.BloodGroup,
                    IsActive = d.IsActive,
                    CreatedAt = d.CreatedAt,
                    UpdateaAt = d.UpdatedAt
                }).ToList();

                response.IsSucced = true;
                response.ErrorMessage = "Patient retrieved successfully.";
            }
            catch (Exception ex)
            {
                await _authservice.LogErrorAsync(ex.ToString(), nameof(GetAllPatientAsync));
                response.IsSucced = false;
                response.ErrorMessage = ex.Message;
            }

            return response;
        }

        public async Task<ResponseModel<PatientResponseDto>> GetPatientDetailByIdAsync(int id)
        {
            var response = new ResponseModel<PatientResponseDto>();

            try
            {
                var doctor = await _patientRepository.GetAsync(d => d.Id == id && d.IsActive);

                if (doctor == null)
                {
                    response.IsSucced = false;
                    response.ErrorMessage = "Patient not found.";
                    return response;
                }

                response.Result = new PatientResponseDto
                {
                    Id = doctor.Id,
                    FirstName = doctor.FirstName,
                    LastName = doctor.LastName,
                    Email = doctor.Email,
                    MobileNumber = doctor.MobileNumber,
                    DateOfBirth = doctor.DateOfBirth,
                    Gender = doctor.Gender,
                    BloodGroup = doctor.BloodGroup,
                    IsActive = doctor.IsActive,
                    CreatedAt = doctor.CreatedAt,
                    UpdateaAt = doctor.UpdatedAt
                };

                response.IsSucced = true;
                response.ErrorMessage = "Patient details retrieved successfully.";
            }
            catch (Exception ex)
            {
                await _authservice.LogErrorAsync(ex.ToString(), nameof(GetPatientDetailByIdAsync));
                response.IsSucced = false;
                response.ErrorMessage = ex.Message;
            }

            return response;
        }

        public async Task<ResponseModel<bool>> DeletePatientDetailAsync(int id)
        {
            var response = new ResponseModel<bool>();

            try
            {
                var doctor = await _patientRepository.GetAsync(d => d.Id == id);

                if (doctor == null)
                {
                    response.IsSucced = false;
                    response.ErrorMessage = "Patient not found.";
                    return response;
                }

                doctor.IsActive = false;

                _patientRepository.Update(doctor);
                await _patientRepository.SaveChangesAsync();

                response.IsSucced = true;
                response.Result = true;
                response.ErrorMessage = "Patient deleted successfully.";
            }
            catch (Exception ex)
            {
                await _authservice.LogErrorAsync(ex.ToString(), nameof(DeletePatientDetailAsync));
                response.IsSucced = false;
                response.ErrorMessage = ex.Message;
            }

            return response;
        }

        public async Task<ResponseModel<bool>> UpdatePatientDetailsAsync(UpdatePatientDto model)
        {
            var response = new ResponseModel<bool>();
            try
            {
                var patient = await _patientRepository
                    .GetAsync(p => p.Id == model.Id);

                if (patient == null)
                {
                    response.IsSucced = false;
                    response.ErrorMessage = "Patient not found.";
                    return response;
                }

                if (model.DateOfBirth.HasValue)patient.DateOfBirth = DateOnly.FromDateTime(model.DateOfBirth.Value);
                if (!string.IsNullOrWhiteSpace(model.Gender)) patient.Gender = model.Gender;
                if (!string.IsNullOrWhiteSpace(model.BloodGroup)) patient.BloodGroup = model.BloodGroup;              
                patient.UpdatedAt = DateTime.Now;

                _patientRepository.Update(patient);
                await _patientRepository.SaveChangesAsync();

                response.IsSucced = true;
                response.Result = true;
                response.ErrorMessage = "Patient details updated successfully.";
            }
            catch (Exception ex)
            {
                await _authservice.LogErrorAsync(ex.ToString(), nameof(UpdatePatientDetailsAsync));
                response.IsSucced = false;
                response.ErrorMessage = "An unexpected error occurred while updating patient details.";
            }

            return response;
        }
    }
}

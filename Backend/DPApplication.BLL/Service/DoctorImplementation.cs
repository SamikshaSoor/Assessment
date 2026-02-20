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
using Microsoft.Data.SqlClient;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Configuration;

namespace DPApplication.BLL.Service
{
    public class DoctorImplementation : IDoctor
    {
        private readonly UserManager<ApplicationUser> _userManager;
        private readonly IConfiguration _configuration;
        private readonly RoleManager<IdentityRole<Guid>> _roleManager;
        private readonly IGenericRepository<Doctor> _doctorRepository;
        private readonly IAuth _authservice;

        public DoctorImplementation(
            UserManager<ApplicationUser> userManager, IConfiguration configuration, RoleManager<IdentityRole<Guid>> roleManager,
            IGenericRepository<Doctor> doctorRepository, IAuth authservice)
        {
            _userManager = userManager;
            _configuration = configuration;
            _roleManager = roleManager;
            _doctorRepository = doctorRepository;
            _authservice = authservice;
        }
        private async Task<ResponseModel<ApplicationUser>> CreateAndAssignUserAsync(RegisterInputGen2 model, UserRole role)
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

        public async Task<ResponseModel<bool>> RegisterDoctorAsync(RegisterInputGen2 model)
        {

            var response = new ResponseModel<bool>(); 
            try
            {

                // 🔍 Check duplicate doctor
                var existingDoctor = await _doctorRepository
                    .GetAsync(d => d.LicenseNumber == model.LicenseNumber);

                if (existingDoctor != null)
                {
                    response.IsSucced = false;
                    response.ErrorMessage = "Doctor with this license number already exists";
                    return response;
                }

                // 1️⃣ Create Identity User
                var userResponse = await CreateAndAssignUserAsync(model, UserRole.Doctor);

                if (!userResponse.IsSucced)
                {
                    response.IsSucced = false;
                    response.ErrorMessage = userResponse.ErrorMessage;
                    return response;
                }

                var user = userResponse.Result;

                // 2️⃣ Create Doctor
                var doctor = new Doctor
                {
                    UserId = user.Id,
                    FirstName = model.FirstName,
                    LastName = model.LastName,
                    Email = model.Email,
                    MobileNumber = model.MobileNumber,
                    Specialization = model.Specialization,
                    ExperienceYears = model.ExperienceYears,
                    LicenseNumber = model.LicenseNumber,
                    IsActive = true,
                    CreatedAt = DateTime.Now
                };

                await _doctorRepository.AddAsync(doctor);
                await _doctorRepository.SaveChangesAsync();

                response.IsSucced = true;
                response.Result = true;
                response.ErrorMessage = "Doctor registered successfully";
            }
            catch (Exception ex)
            {
                await _authservice.LogErrorAsync(ex.ToString(), nameof(RegisterDoctorAsync));
                response.IsSucced = false;
                response.ErrorMessage = ex.Message;
            }
           

            return response;
        }

        public async Task<ResponseModel<List<DoctorResponseDto>>> GetAllDoctorsAsync()
        {
            var response = new ResponseModel<List<DoctorResponseDto>>();

            try
            {
                var doctors = await _doctorRepository.GetAllAsync();

                if (doctors == null || !doctors.Any())
                {
                    response.IsSucced = false;
                    response.ErrorMessage = "No doctors found.";
                    return response;
                }

                response.Result = doctors.Select(d => new DoctorResponseDto
                {
                    Id = d.Id,
                    FirstName = d.FirstName, 
                    LastName = d.LastName,
                    MobileNumber = d.MobileNumber,
                    Email = d.Email,
                    Specialization = d.Specialization,
                    ExperienceYears = d.ExperienceYears,
                    LicenseNumber = d.LicenseNumber,
                    IsActive = d.IsActive,
                    CreatedAt = d.CreatedAt,
                    UpdateaAt = d.UpdatedAt
                }).ToList();

                response.IsSucced = true;
                response.ErrorMessage = "Doctors retrieved successfully.";
            }
            catch (Exception ex)
            {
                await _authservice.LogErrorAsync(ex.ToString(), nameof(GetAllDoctorsAsync));
                response.IsSucced = false;
                response.ErrorMessage =ex.Message;
            }

            return response;
        }

        public async Task<ResponseModel<DoctorResponseDto>> GetDoctorDetailByIdAsync(int id)
        {
            var response = new ResponseModel<DoctorResponseDto>();

            try
            {
                var doctor = await _doctorRepository.GetAsync(d => d.Id == id && d.IsActive);

                if (doctor == null)
                {
                    response.IsSucced = false;
                    response.ErrorMessage = "Doctor not found.";
                    return response;
                }

                response.Result = new DoctorResponseDto
                {
                    Id = doctor.Id,
                    FirstName = doctor.FirstName,
                    LastName = doctor.LastName,
                    Email = doctor.Email,
                    MobileNumber =doctor.MobileNumber,
                    Specialization = doctor.Specialization,
                    ExperienceYears = doctor.ExperienceYears,
                    LicenseNumber = doctor.LicenseNumber,
                    IsActive = doctor.IsActive,
                    CreatedAt = doctor.CreatedAt,
                    UpdateaAt = doctor.UpdatedAt
                };

                response.IsSucced = true;
                response.ErrorMessage = "Doctor details retrieved successfully.";
            }
            catch (Exception ex)
            {
                await _authservice.LogErrorAsync(ex.ToString(), nameof(GetDoctorDetailByIdAsync));
                response.IsSucced = false;
                response.ErrorMessage = ex.Message;
            }

            return response;
        }

        public async Task<ResponseModel<bool>> DeleteDoctorDetailAsync(int id)
        {
            var response = new ResponseModel<bool>();

            try
            {
                var doctor = await _doctorRepository.GetAsync(d => d.Id == id);

                if (doctor == null)
                {
                    response.IsSucced = false;
                    response.ErrorMessage = "Doctor not found.";
                    return response;
                }

                doctor.IsActive = false;

                _doctorRepository.Update(doctor);
                await _doctorRepository.SaveChangesAsync();

                response.IsSucced = true;
                response.Result = true;
                response.ErrorMessage = "Doctor deleted successfully.";
            }
            catch (Exception ex)
            {
                await _authservice.LogErrorAsync(ex.ToString(), nameof(DeleteDoctorDetailAsync));
                response.IsSucced = false;
                response.ErrorMessage = ex.Message;
            }

            return response;
        }

        public async Task<ResponseModel<bool>> UpdateDoctorDetailsAsync(UpdateDoctorDto model)
        {
            var response = new ResponseModel<bool>();

            try
            {
                // 1️⃣ Check if doctor exists
                var doctor = await _doctorRepository.GetAsync(d => d.Id == model.Id && d.IsActive);
                if (doctor == null)
                {
                    response.IsSucced = false;
                    response.ErrorMessage = "Doctor not found or inactive.";
                    return response;
                }

                // 2️⃣ Check if LicenseNumber is unique (exclude current doctor)
                var duplicateLicense = await _doctorRepository.GetAsync(d => d.LicenseNumber == model.LicenseNumber && d.Id != model.Id);
                if (duplicateLicense != null)
                {
                    response.IsSucced = false;
                    response.ErrorMessage = "License number already exists for another doctor.";
                    return response;
                }

                // 3️⃣ Update fields
                doctor.Specialization = model.Specialization;
                doctor.ExperienceYears = model.ExperienceYears;
                doctor.LicenseNumber = model.LicenseNumber;
                doctor.UpdatedAt= DateTime.Now;

                _doctorRepository.Update(doctor);
                await _doctorRepository.SaveChangesAsync();

                response.IsSucced = true;
                response.Result = true;
                response.ErrorMessage = "Doctor details updated successfully.";
            }
            catch (Exception ex)
            {
                await _authservice.LogErrorAsync(ex.ToString(), nameof(UpdateDoctorDetailsAsync));
                response.IsSucced = false;
                response.ErrorMessage = $"An error occurred: {ex.Message}";               
            }

            return response;
        }

    }
}

using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using DPApplication.BLL.Models;
using DPApplication.BLL.Repository;
using DPApplication.DAL.Entities;
using DPApplication.DAL.UnitOFWork;

namespace DPApplication.BLL.Service
{
    public class AppointmentService : IAppointment
    {
        private readonly IGenericRepository<Appointment> _appointmentRepo;
        private readonly IGenericRepository<Doctor> _doctorRepo;
        private readonly IGenericRepository<Patient> _patientRepo;
        private readonly IAuth _authservice;

        public AppointmentService(
            IGenericRepository<Appointment> appointmentRepo,
            IGenericRepository<Doctor> doctorRepo,
            IGenericRepository<Patient> patientRepo,
            IAuth authservice)
        {
            _appointmentRepo = appointmentRepo;
            _doctorRepo = doctorRepo;
            _patientRepo = patientRepo;
            _authservice = authservice;
        }

        public async Task<ResponseModel<bool>> RegisterAppointmentAsync(RegisterAppointmentInput model)
        {

            var response = new ResponseModel<bool>();
            try
            {
                var doctorExists = await _doctorRepo.GetAsync(x => x.Id == model.DoctorId && x.IsActive);
                if (doctorExists == null)
                {
                    response.IsSucced = false;
                    response.ErrorMessage = "Doctor not found or inactive.";
                    return response;
                }

                var patientExists = await _patientRepo.GetAsync(x => x.Id == model.PatientId && x.IsActive);
                if (patientExists == null)
                {
                    response.IsSucced = false;
                    response.ErrorMessage = "Patient not found or inactive.";
                    return response;
                }

                if (model.AppointmentDate <= DateTime.Now)
                {
                    response.IsSucced = false;
                    response.ErrorMessage = "Appointment date must be in the future.";
                    return response;
                }

                var duplicate = await _appointmentRepo.GetAsync(x =>
                    x.DoctorId == model.DoctorId &&
                    x.AppointmentDate == model.AppointmentDate);

                if (duplicate != null)
                {
                    response.IsSucced = false;
                    response.ErrorMessage = "Doctor already has an appointment at this time.";
                    return response;
                }

                var appointment = new Appointment
                {
                    DoctorId = model.DoctorId,
                    PatientId = model.PatientId,
                    AppointmentDate = model.AppointmentDate,
                    Status = "Pending",
                    Notes = model.Notes,
                    CreatedAt = DateTime.Now
                };

                await _appointmentRepo.AddAsync(appointment);
                await _appointmentRepo.SaveChangesAsync();

                response.IsSucced = true;
                response.Result = true;
                response.ErrorMessage = "Appointment registered successfully.";
            }
            catch (Exception ex)
            {
                await _authservice.LogErrorAsync(ex.ToString(), nameof(RegisterAppointmentAsync));
                response.IsSucced = false;
                response.ErrorMessage = ex.Message;
            }

            return response;
        }

        public async Task<ResponseModel<List<AppointmentDto>>> GetAppointmentsAsync(int? doctorId,int? patientId,string? status)
        {
            var response = new ResponseModel<List<AppointmentDto>>();

            try
            {
                var appointments = new List<AppointmentDto>();

                var appointmentList = await _appointmentRepo.GetAllAsync();

                if (doctorId.HasValue)
                    appointmentList = appointmentList.Where(x => x.DoctorId == doctorId.Value).ToList();

                if (patientId.HasValue)
                    appointmentList = appointmentList.Where(x => x.PatientId == patientId.Value).ToList();

                if (!string.IsNullOrWhiteSpace(status))
                    appointmentList = appointmentList
                        .Where(x => x.Status.Equals(status, StringComparison.OrdinalIgnoreCase))
                        .ToList();

                foreach (var appt in appointmentList)
                {
                    var doctor = await _doctorRepo.GetAsync(d => d.Id == appt.DoctorId);
                    var patient = await _patientRepo.GetAsync(p => p.Id == appt.PatientId);

                    appointments.Add(new AppointmentDto
                    {
                        Id = appt.Id,
                        DoctorId = appt.DoctorId,
                        DoctorName = doctor != null
                            ? doctor.FirstName + " " + doctor.LastName
                            : string.Empty,

                        PatientId = appt.PatientId,
                        PatientName = patient != null
                            ? patient.FirstName + " " + patient.LastName
                            : string.Empty,

                        AppointmentDate = appt.AppointmentDate,
                        Status = appt.Status,
                        Notes = appt.Notes,
                        CreatedAt = appt.CreatedAt
                    });
                }

                response.IsSucced = true;
                response.Result = appointments
                    .OrderBy(x => x.AppointmentDate)
                    .ToList();
            }
            catch (Exception ex)
            {
                response.IsSucced = false;
                response.ErrorMessage = "Failed to retrieve appointments.";
                await _authservice.LogErrorAsync(ex.ToString(), nameof(GetAppointmentsAsync));
            }

            return response;
        }

        public async Task<ResponseModel<string>> UpdateAppointmentAsync(UpdateAppointmentInput model)
        {
            var response = new ResponseModel<string>();

            try
            {
                var appointment = await _appointmentRepo.GetByIdAsync(model.Id);

                if (appointment == null)
                {
                    response.IsSucced = false;
                    response.ErrorMessage = "Appointment not found.";
                    return response;
                }

                // Update only provided fields
                if (model.AppointmentDate.HasValue)
                    appointment.AppointmentDate = model.AppointmentDate.Value;

                if (!string.IsNullOrWhiteSpace(model.Status))
                    appointment.Status = model.Status;

                if (!string.IsNullOrWhiteSpace(model.Notes))
                    appointment.Notes = model.Notes;

                _appointmentRepo.Update(appointment);
                await _appointmentRepo.SaveChangesAsync();

                response.IsSucced = true;
                response.Result = "Appointment updated successfully.";
            }
            catch (Exception ex)
            {
                response.IsSucced = false;
                response.ErrorMessage = "Failed to update appointment.";
                await _authservice.LogErrorAsync(ex.ToString(), nameof(UpdateAppointmentAsync));
            }

            return response;
        }

        public async Task<ResponseModel<string>> CancelAppointmentAsync(int id)
        {
            var response = new ResponseModel<string>();

            try
            {
                var appointment = await _appointmentRepo.GetByIdAsync(id);

                if (appointment == null)
                {
                    response.IsSucced = false;
                    response.ErrorMessage = "Appointment not found.";
                    return response;
                }

                if (appointment.Status == "Cancelled")
                {
                    response.IsSucced = false;
                    response.ErrorMessage = "Appointment is already cancelled.";
                    return response;
                }

                appointment.Status = "Cancelled";

                _appointmentRepo.Update(appointment);
                await _appointmentRepo.SaveChangesAsync();

                response.IsSucced = true;
                response.Result = "Appointment cancelled successfully.";
            }
            catch (Exception ex)
            {
                response.IsSucced = false;
                response.ErrorMessage = "Failed to cancel appointment.";
                await _authservice.LogErrorAsync(ex.ToString(), nameof(CancelAppointmentAsync));
            }

            return response;
        }

        public async Task<ResponseModel<string>> ApproveAppointmentAsync(int id)
        {
            var response = new ResponseModel<string>();

            try
            {
                var appointment = await _appointmentRepo.GetByIdAsync(id);

                if (appointment == null)
                {
                    response.IsSucced = false;
                    response.ErrorMessage = "Appointment not found.";
                    return response;
                }

                if (appointment.Status == "Approved")
                {
                    response.IsSucced = false;
                    response.ErrorMessage = "Appointment is already approved.";
                    return response;
                }

                if (appointment.Status == "Cancelled")
                {
                    response.IsSucced = false;
                    response.ErrorMessage = "Cancelled appointment cannot be approved.";
                    return response;
                }

                appointment.Status = "Approved";

                _appointmentRepo.Update(appointment);
                await _appointmentRepo.SaveChangesAsync();

                response.IsSucced = true;
                response.Result = "Appointment approved successfully.";
            }
            catch (Exception ex)
            {
                response.IsSucced = false;
                response.ErrorMessage = "Failed to approve appointment.";
                await _authservice.LogErrorAsync(ex.ToString(), nameof(ApproveAppointmentAsync));
            }

            return response;
        }

        public async Task<ResponseModel<string>> CompleteAppointmentAsync(int id)
        {
            var response = new ResponseModel<string>();

            try
            {
                var appointment = await _appointmentRepo.GetByIdAsync(id);

                if (appointment == null)
                {
                    response.IsSucced = false;
                    response.ErrorMessage = "Appointment not found.";
                    return response;
                }

                if (appointment.Status != "Approved")
                {
                    response.IsSucced = false;
                    response.ErrorMessage = "Only approved appointments can be completed.";
                    return response;
                }

                appointment.Status = "Completed";

                _appointmentRepo.Update(appointment);
                await _appointmentRepo.SaveChangesAsync();

                response.IsSucced = true;
                response.Result = "Appointment completed successfully.";
            }
            catch (Exception ex)
            {
                response.IsSucced = false;
                response.ErrorMessage = "Failed to complete appointment.";
                await _authservice.LogErrorAsync(ex.ToString(), nameof(CompleteAppointmentAsync));
            }

            return response;
        }

        public async Task<ResponseModel<List<AppointmentDto>>> GetAllAppointmentsAsync()
        {
            var response = new ResponseModel<List<AppointmentDto>>();

            try
            {
                var appointments = await _appointmentRepo.GetAllAsync(); 

                var result = appointments.Select(a => new AppointmentDto
                {
                    Id = a.Id,
                    DoctorId = a.DoctorId,
                    PatientId = a.PatientId,
                    AppointmentDate = a.AppointmentDate,
                    Status = a.Status,
                    Notes = a.Notes,
                    CreatedAt = a.CreatedAt
                })
                .OrderBy(a => a.AppointmentDate)
                .ToList();

                response.IsSucced = true;
                response.Result = result;
            }
            catch (Exception ex)
            {
                response.IsSucced = false;
                response.ErrorMessage = "Failed to fetch appointments.";
                await _authservice.LogErrorAsync(ex.ToString(), nameof(GetAllAppointmentsAsync));
            }

            return response;
        }
    }

}

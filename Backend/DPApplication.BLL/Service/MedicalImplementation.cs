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
    public class MedicalImplementation : IMedical
    {
        private readonly IGenericRepository<Appointment> _appointmentRepo;
        private readonly IGenericRepository<Doctor> _doctorRepo;
        private readonly IGenericRepository<Patient> _patientRepo;
        private readonly IGenericRepository<MedicalReport> _medicalReportRepo;
        private readonly IAuth _authservice;

        public MedicalImplementation(
            IGenericRepository<Appointment> appointmentRepo,
            IGenericRepository<Doctor> doctorRepo,
            IGenericRepository<Patient> patientRepo,
            IAuth authservice,
            IGenericRepository<MedicalReport> medicalReportRepo)
        {
            _appointmentRepo = appointmentRepo;
            _doctorRepo = doctorRepo;
            _patientRepo = patientRepo;
            _authservice = authservice;
            _medicalReportRepo = medicalReportRepo;
        }

        public async Task<ResponseModel<bool>> CreateMedicalReportAsync(CreateMedicalReportInput model)
        {
            var response = new ResponseModel<bool>();

            try
            {
                // Check appointment exists
                var appointment = await _appointmentRepo.GetAsync(x => x.Id == model.AppointmentId);
                if (appointment == null)
                {
                    response.IsSucced = false;
                    response.ErrorMessage = "Appointment not found.";
                    return response;
                }

                // Check duplicate report
                var existing = await _medicalReportRepo.GetAsync(x => x.AppointmentId == model.AppointmentId);
                if (existing != null)
                {
                    response.IsSucced = false;
                    response.ErrorMessage = "Medical report already exists for this appointment.";
                    return response;
                }

                var report = new MedicalReport
                {
                    AppointmentId = model.AppointmentId,
                    Diagnosis = model.Diagnosis,
                    Prescription = model.Prescription,
                    Remarks = model.Remarks,
                    CreatedAt = DateTime.UtcNow
                };

                await _medicalReportRepo.AddAsync(report);
                await _medicalReportRepo.SaveChangesAsync();

                response.IsSucced = true;
                response.Result = true;
                response.ErrorMessage = "Medical report created successfully.";
            }
            catch (Exception ex)
            {
                response.IsSucced = false;
                response.ErrorMessage = "Failed to create medical report.";
                await _authservice.LogErrorAsync(ex.ToString(), nameof(CreateMedicalReportAsync));
            }

            return response;
        }

        public async Task<ResponseModel<bool>> UpdateMedicalReportAsync(UpdateMedicalReportInput model)
        {
            var response = new ResponseModel<bool>();

            try
            {
                var report = await _medicalReportRepo.GetAsync(x => x.Id == model.Id);
                if (report == null)
                {
                    response.IsSucced = false;
                    response.ErrorMessage = "Medical report not found.";
                    return response;
                }

                if (!string.IsNullOrWhiteSpace(model.Diagnosis))
                    report.Diagnosis = model.Diagnosis;

                if (!string.IsNullOrWhiteSpace(model.Prescription))
                    report.Prescription = model.Prescription;

                if (!string.IsNullOrWhiteSpace(model.Remarks))
                    report.Remarks = model.Remarks;

                await _medicalReportRepo.SaveChangesAsync();

                response.IsSucced = true;
                response.Result = true;
                response.ErrorMessage = "Medical report updated successfully.";
            }
            catch (Exception ex)
            {
                response.IsSucced = false;
                response.ErrorMessage = "Failed to update medical report.";
                await _authservice.LogErrorAsync(ex.ToString(), nameof(UpdateMedicalReportAsync));
            }

            return response;
        }

        public async Task<ResponseModel<MedicalReport>> GetReportByAppointmentIdAsync(int appointmentId)
        {
            var response = new ResponseModel<MedicalReport>();

            try
            {
                var report = await _medicalReportRepo.GetAsync(x => x.AppointmentId == appointmentId);
                if (report == null)
                {
                    response.IsSucced = false;
                    response.ErrorMessage = "Medical report not found.";
                    return response;
                }

                response.IsSucced = true;
                response.Result = report;
            }
            catch (Exception ex)
            {
                response.IsSucced = false;
                response.ErrorMessage = "Failed to fetch medical report.";
                await _authservice.LogErrorAsync(ex.ToString(), nameof(GetReportByAppointmentIdAsync));
            }

            return response;
        }

        public async Task<ResponseModel<MedicalReport>> GetMedicalReportByIdAsync(int id)
        {
            var response = new ResponseModel<MedicalReport>();

            try
            {
                var report = await _medicalReportRepo.GetAsync(x => x.Id == id);
                if (report == null)
                {
                    response.IsSucced = false;
                    response.ErrorMessage = "Medical report not found.";
                    return response;
                }

                response.IsSucced = true;
                response.Result = report;
            }
            catch (Exception ex)
            {
                response.IsSucced = false;
                response.ErrorMessage = "Failed to fetch medical report.";
                await _authservice.LogErrorAsync(ex.ToString(), nameof(GetMedicalReportByIdAsync));
            }

            return response;
        }
    }
}

using System;
using System.Collections.Generic;

namespace DPApplication.DAL.Entities;

public partial class Appointment
{
    public int Id { get; set; }

    public int DoctorId { get; set; }

    public int PatientId { get; set; }

    public DateTime AppointmentDate { get; set; }

    public string Status { get; set; } = null!;

    public string? Notes { get; set; }

    public DateTime CreatedAt { get; set; }

    public virtual Doctor Doctor { get; set; } = null!;

    public virtual MedicalReport? MedicalReport { get; set; }

    public virtual Patient Patient { get; set; } = null!;
}

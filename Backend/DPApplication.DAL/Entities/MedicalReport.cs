using System;
using System.Collections.Generic;

namespace DPApplication.DAL.Entities;

public partial class MedicalReport
{
    public int Id { get; set; }

    public int AppointmentId { get; set; }

    public string Diagnosis { get; set; } = null!;

    public string Prescription { get; set; } = null!;

    public string? Remarks { get; set; }

    public DateTime CreatedAt { get; set; }

    public virtual Appointment Appointment { get; set; } = null!;
}

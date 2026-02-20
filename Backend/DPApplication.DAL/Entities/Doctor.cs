using System;
using System.Collections.Generic;

namespace DPApplication.DAL.Entities;

public partial class Doctor
{
    public int Id { get; set; }

    public Guid UserId { get; set; }

    public string Specialization { get; set; } = null!;

    public int ExperienceYears { get; set; }

    public string LicenseNumber { get; set; } = null!;

    public bool IsActive { get; set; }

    public DateTime CreatedAt { get; set; }

    public string? FirstName { get; set; }

    public string? LastName { get; set; }

    public string? Email { get; set; }

    public DateTime? UpdatedAt { get; set; }

    public string? MobileNumber { get; set; }

    public virtual ICollection<Appointment> Appointments { get; set; } = new List<Appointment>();

    public virtual AspNetUser User { get; set; } = null!;
}

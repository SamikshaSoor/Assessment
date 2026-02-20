using System;
using System.Collections.Generic;

namespace DPApplication.DAL.Entities;

public partial class ErrorLog
{
    public int Id { get; set; }

    public string? ErrorMessage { get; set; }

    public string? Source { get; set; }

    public DateTime ErrorDate { get; set; }
}

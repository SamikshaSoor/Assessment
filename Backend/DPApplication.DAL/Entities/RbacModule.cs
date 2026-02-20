using System;
using System.Collections.Generic;

namespace DPApplication.DAL.Entities;

public partial class RbacModule
{
    public Guid ModuleId { get; set; }

    public string? Name { get; set; }

    public int? StatusCode { get; set; }

    public DateTime? CreatedAt { get; set; }

    public DateTime? UpdatedAt { get; set; }
}

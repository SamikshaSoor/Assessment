using System;
using System.Collections.Generic;

namespace DPApplication.DAL.Entities;

public partial class RbacModulePermission
{
    public Guid ModulePermissionId { get; set; }

    public Guid? ModuleId { get; set; }

    public string? PermisionName { get; set; }

    public int? PermisionCode { get; set; }

    public DateTime? CreatedAt { get; set; }

    public DateTime? UpdatedAt { get; set; }
}

using System;
using System.Collections.Generic;

namespace DPApplication.DAL.Entities;

public partial class RbacRoleAccess
{
    public Guid RoleAccessId { get; set; }

    public Guid? RoleId { get; set; }

    public Guid? ModulePermissionId { get; set; }
}

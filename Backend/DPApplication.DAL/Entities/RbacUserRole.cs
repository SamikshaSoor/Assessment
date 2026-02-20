using System;
using System.Collections.Generic;

namespace DPApplication.DAL.Entities;

public partial class RbacUserRole
{
    public Guid UserRoleId { get; set; }

    public Guid? UserId { get; set; }

    public Guid? RoleId { get; set; }
}

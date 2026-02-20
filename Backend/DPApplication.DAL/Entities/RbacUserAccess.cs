using System;
using System.Collections.Generic;

namespace DPApplication.DAL.Entities;

public partial class RbacUserAccess
{
    public Guid UserAccessId { get; set; }

    public Guid? UserId { get; set; }

    public Guid? ModulePermissionId { get; set; }
}

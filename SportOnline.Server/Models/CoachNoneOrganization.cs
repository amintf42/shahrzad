using System;
using System.Collections.Generic;

namespace SportOnline.Server.Models;

public partial class CoachNoneOrganization
{
    public long Id { get; set; }

    public string ComplexName { get; set; } = null!;

    public long FieldId { get; set; }

    public DateTime StartTime { get; set; }

    public DateTime FinishTime { get; set; }

    public string ManagerName { get; set; } = null!;

    public string Address { get; set; } = null!;

    public string PhoneNumber { get; set; } = null!;

    public long CoachInfoId { get; set; }

    public virtual CoachInformation CoachInfo { get; set; } = null!;

    public virtual Field Field { get; set; } = null!;
}

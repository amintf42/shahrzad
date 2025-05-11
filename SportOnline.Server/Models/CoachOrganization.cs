using System;
using System.Collections.Generic;

namespace SportOnline.Server.Models;

public partial class CoachOrganization
{
    public long Id { get; set; }

    public long ComplexId { get; set; }

    public long FieldId { get; set; }

    public DateTime StartDate { get; set; }

    public DateTime FinishDate { get; set; }

    public string ManagerName { get; set; } = null!;

    public long CoachInfoId { get; set; }

    public virtual CoachInformation CoachInfo { get; set; } = null!;

    public virtual Field Field { get; set; } = null!;
}

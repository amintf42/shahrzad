using System;
using System.Collections.Generic;

namespace SportOnline.Server.Models;

public partial class CoachWorkflow
{
    public long Id { get; set; }

    public DateTime Date { get; set; }

    public string? Description { get; set; }

    public long UserId { get; set; }

    public long CoachInfoId { get; set; }

    public long StatusId { get; set; }

    public virtual CoachInformation CoachInfo { get; set; } = null!;

    public virtual EnumerableValue Status { get; set; } = null!;

    public virtual User User { get; set; } = null!;
}

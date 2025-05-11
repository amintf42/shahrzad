using System;
using System.Collections.Generic;

namespace SportOnline.Server.Models;

public partial class CartablCoachingStatus
{
    public long Id { get; set; }

    public DateTime StatusDate { get; set; }

    public string? Description { get; set; }

    public long? UserId { get; set; }

    public string? Command { get; set; }

    public long StatusId { get; set; }

    public long CoachInfoId { get; set; }

    public virtual CoachInformation CoachInfo { get; set; } = null!;

    public virtual EnumerableValue Status { get; set; } = null!;

    public virtual User? User { get; set; }
}

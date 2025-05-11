using System;
using System.Collections.Generic;

namespace SportOnline.Server.Models;

public partial class ReservationLog
{
    public long Id { get; set; }

    public string TaskName { get; set; } = null!;

    public long UserId { get; set; }

    public DateTime LogDate { get; set; }

    public string? ClientIp { get; set; }

    public long? ReservationId { get; set; }

    public bool HasError { get; set; }

    public string? Input { get; set; }

    public string? Result { get; set; }

    public long? ResponseTime { get; set; }
}

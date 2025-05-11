using System;
using System.Collections.Generic;

namespace SportOnline.Server.Models;

public partial class Attendance
{
    public long Id { get; set; }

    public long AthleteId { get; set; }

    public long SessionId { get; set; }

    public DateTime EntranceTime { get; set; }

    public long? ComplexId { get; set; }

    public long? ClientId { get; set; }

    public virtual Athlete Athlete { get; set; } = null!;

    public virtual Session Session { get; set; } = null!;
}

using System;
using System.Collections.Generic;

namespace SportOnline.Server.Models;

public partial class WorkingHour
{
    public long Id { get; set; }

    public long ComplexId { get; set; }

    public long DayOfWeek { get; set; }

    public TimeOnly? StartTime { get; set; }

    public TimeOnly? EndTime { get; set; }

    public virtual Complex Complex { get; set; } = null!;

    public virtual EnumerableValue DayOfWeekNavigation { get; set; } = null!;
}

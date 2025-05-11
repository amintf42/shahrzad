using System;
using System.Collections.Generic;

namespace SportOnline.Server.Models;

public partial class ClassTariff
{
    public long Id { get; set; }

    public long PlaceId { get; set; }

    public long CourseId { get; set; }

    public long SessionCount { get; set; }

    public double Price { get; set; }

    public long? Capacity { get; set; }

    public virtual Course Course { get; set; } = null!;

    public virtual Place Place { get; set; } = null!;
}

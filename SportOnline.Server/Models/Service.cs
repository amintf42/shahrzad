using System;
using System.Collections.Generic;

namespace SportOnline.Server.Models;

public partial class Service
{
    public long Id { get; set; }

    public long ComplexId { get; set; }

    public long CourseId { get; set; }

    public virtual Complex Complex { get; set; } = null!;

    public virtual Course Course { get; set; } = null!;
}

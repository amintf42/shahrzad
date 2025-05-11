using System;
using System.Collections.Generic;

namespace SportOnline.Server.Models;

public partial class CoachComplex
{
    public long Id { get; set; }

    public long ComplexId { get; set; }

    public long CoachId { get; set; }

    public long CourseCount { get; set; }

    public virtual Coach Coach { get; set; } = null!;

    public virtual Complex Complex { get; set; } = null!;
}

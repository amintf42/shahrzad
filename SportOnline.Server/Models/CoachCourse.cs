using System;
using System.Collections.Generic;

namespace SportOnline.Server.Models;

public partial class CoachCourse
{
    public long Id { get; set; }

    public long CoachId { get; set; }

    public long CourseId { get; set; }

    public long? CoachDegreeId { get; set; }

    public long? ComplexId { get; set; }

    public virtual Coach Coach { get; set; } = null!;

    public virtual EnumerableValue? CoachDegree { get; set; }

    public virtual Complex? Complex { get; set; }

    public virtual Course Course { get; set; } = null!;
}

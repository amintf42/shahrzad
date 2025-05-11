using System;
using System.Collections.Generic;

namespace SportOnline.Server.Models;

public partial class FieldTendency
{
    public long Id { get; set; }

    public long FieldId { get; set; }

    public string? Title { get; set; }

    public string? Description { get; set; }

    public virtual ICollection<Course> Courses { get; set; } = new List<Course>();

    public virtual Field Field { get; set; } = null!;
}

using System;
using System.Collections.Generic;

namespace SportOnline.Server.Models;

public partial class ComplexSuspension
{
    public long Id { get; set; }

    public long ComplexId { get; set; }

    public DateTime SuspensionDate { get; set; }

    public string? Description { get; set; }

    public virtual Complex Complex { get; set; } = null!;
}

using System;
using System.Collections.Generic;

namespace SportOnline.Server.Models;

public partial class BoxOffice
{
    public long Id { get; set; }

    public long ComplexId { get; set; }

    public long? WorkerId { get; set; }

    public virtual Complex Complex { get; set; } = null!;

    public virtual User? Worker { get; set; }
}

using System;
using System.Collections.Generic;

namespace SportOnline.Server.Models;

public partial class District
{
    public long Id { get; set; }

    public string Title { get; set; } = null!;

    public long RegionId { get; set; }

    public virtual ICollection<Area> Areas { get; set; } = new List<Area>();

    public virtual Region Region { get; set; } = null!;
}

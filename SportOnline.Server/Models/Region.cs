using System;
using System.Collections.Generic;

namespace SportOnline.Server.Models;

public partial class Region
{
    public long Id { get; set; }

    public string Title { get; set; } = null!;

    public virtual ICollection<District> Districts { get; set; } = new List<District>();
}

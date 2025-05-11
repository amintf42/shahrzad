using System;
using System.Collections.Generic;

namespace SportOnline.Server.Models;

public partial class AgeGroup
{
    public long Id { get; set; }

    public string Title { get; set; } = null!;

    public long MinimumAge { get; set; }

    public long MaximumAge { get; set; }

    public virtual ICollection<FieldInformation> FieldInformations { get; set; } = new List<FieldInformation>();
}

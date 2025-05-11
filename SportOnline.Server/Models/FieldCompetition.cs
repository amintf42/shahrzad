using System;
using System.Collections.Generic;

namespace SportOnline.Server.Models;

public partial class FieldCompetition
{
    public long Id { get; set; }

    public string Title { get; set; } = null!;

    public string? Description { get; set; }

    public string? Code { get; set; }

    public virtual ICollection<FieldInformation> FieldInformations { get; set; } = new List<FieldInformation>();
}

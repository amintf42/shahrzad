using System;
using System.Collections.Generic;

namespace SportOnline.Server.Models;

public partial class Parish
{
    public long Id { get; set; }

    public long Region { get; set; }

    public long Area { get; set; }

    public string? District { get; set; }

    public virtual ICollection<CoachTariffDetail> CoachTariffDetails { get; set; } = new List<CoachTariffDetail>();

    public virtual ICollection<Complex> Complexes { get; set; } = new List<Complex>();

    public virtual ICollection<Organization> Organizations { get; set; } = new List<Organization>();
}

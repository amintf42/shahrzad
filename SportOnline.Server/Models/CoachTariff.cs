using System;
using System.Collections.Generic;

namespace SportOnline.Server.Models;

public partial class CoachTariff
{
    public long Id { get; set; }

    public DateTime? FromDate { get; set; }

    public DateTime? ToDate { get; set; }

    public string Title { get; set; } = null!;

    public string? Description { get; set; }

    public virtual ICollection<CoachTariffDetail> CoachTariffDetails { get; set; } = new List<CoachTariffDetail>();
}

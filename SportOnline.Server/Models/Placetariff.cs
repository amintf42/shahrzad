using System;
using System.Collections.Generic;

namespace SportOnline.Server.Models;

public partial class Placetariff
{
    public long Id { get; set; }

    public long PlaceId { get; set; }

    public double PlacetariffAmount { get; set; }

    public virtual Place Place { get; set; } = null!;
}

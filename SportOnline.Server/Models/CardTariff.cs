using System;
using System.Collections.Generic;

namespace SportOnline.Server.Models;

public partial class CardTariff
{
    public long Id { get; set; }

    public double CardTariffAmount { get; set; }

    public long CardCount { get; set; }

    public string? Description { get; set; }
}

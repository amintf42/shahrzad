using System;
using System.Collections.Generic;

namespace SportOnline.Server.Models;

public partial class Inventory
{
    public long Id { get; set; }

    public long CourseTypeId { get; set; }

    public long StoreId { get; set; }

    public long? ServiceTariff { get; set; }

    public long StoreTariff { get; set; }

    public long? QuotaCount { get; set; }

    public virtual Store Store { get; set; } = null!;
}

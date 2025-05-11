using System;
using System.Collections.Generic;

namespace SportOnline.Server.Models;

public partial class CoachTariffDetail
{
    public long Id { get; set; }

    public long CoachTarifId { get; set; }

    public long? RegionId { get; set; }

    public long? FieldGroupId { get; set; }

    public double? Persentage { get; set; }

    public virtual CoachTariff CoachTarif { get; set; } = null!;

    public virtual EnumerableValue? FieldGroup { get; set; }

    public virtual Parish? Region { get; set; }
}

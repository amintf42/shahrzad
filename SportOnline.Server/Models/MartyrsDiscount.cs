using System;
using System.Collections.Generic;

namespace SportOnline.Server.Models;

public partial class MartyrsDiscount
{
    public long Id { get; set; }

    public long MartyrsInfoId { get; set; }

    public double DiscountPercentage { get; set; }

    public DateTime ExpireDate { get; set; }

    public double? ThresholdAmount { get; set; }

    public long? MaximumInDays { get; set; }

    public long? MaximumInMounth { get; set; }

    public long? ThresholdAmountUsage { get; set; }

    public double? DiscountTypeId { get; set; }

    public string? Description { get; set; }

    public virtual MartyrsInformation MartyrsInfo { get; set; } = null!;
}

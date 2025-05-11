using System;
using System.Collections.Generic;

namespace SportOnline.Server.Models;

public partial class ComplexDiscount
{
    public long Id { get; set; }

    public long ComplexId { get; set; }

    public long DiscountId { get; set; }

    public virtual Complex Complex { get; set; } = null!;

    public virtual DiscountType Discount { get; set; } = null!;
}

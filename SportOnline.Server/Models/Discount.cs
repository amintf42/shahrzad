using System;
using System.Collections.Generic;

namespace SportOnline.Server.Models;

public partial class Discount
{
    public long Id { get; set; }

    public double Persentage { get; set; }

    public long? DiscountTypeId { get; set; }

    public long TransactionId { get; set; }

    public string? DiscountDocument { get; set; }

    public long? OrganizationDiscountId { get; set; }

    public double DiscountAmount { get; set; }

    public DateTime DiscountDate { get; set; }

    public long? ComplexId { get; set; }

    public long? ClientId { get; set; }

    public long? MartyrsInfoId { get; set; }

    public virtual DiscountType? DiscountType { get; set; }

    public virtual OrganizationDiscount? OrganizationDiscount { get; set; }

    public virtual Transaction Transaction { get; set; } = null!;
}

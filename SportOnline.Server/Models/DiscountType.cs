using System;
using System.Collections.Generic;

namespace SportOnline.Server.Models;

public partial class DiscountType
{
    public long Id { get; set; }

    public string Title { get; set; } = null!;

    public double Percentage { get; set; }

    public bool IsActive { get; set; }

    public string? Description { get; set; }

    public long? CourseTypeId { get; set; }

    public long? DiscountGroupId { get; set; }

    public virtual ICollection<ComplexDiscount> ComplexDiscounts { get; set; } = new List<ComplexDiscount>();

    public virtual EnumerableValue? CourseType { get; set; }

    public virtual EnumerableValue? DiscountGroup { get; set; }

    public virtual ICollection<Discount> Discounts { get; set; } = new List<Discount>();

    public virtual ICollection<OrganizationDiscount> OrganizationDiscounts { get; set; } = new List<OrganizationDiscount>();
}

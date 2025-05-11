using System;
using System.Collections.Generic;

namespace SportOnline.Server.Models;

public partial class OrganizationDiscount
{
    public long Id { get; set; }

    public long Persentage { get; set; }

    public long SessionCount { get; set; }

    public long OrganizationId { get; set; }

    public long PlaceId { get; set; }

    public DateTime? LetterIssuanceDate { get; set; }

    public DateTime? LetterExpiration { get; set; }

    public long? RemainingSession { get; set; }

    public string? Description { get; set; }

    public string? LetterId { get; set; }

    public long? DiscountTypeId { get; set; }

    public bool? IsUsed { get; set; }

    public virtual DiscountType? DiscountType { get; set; }

    public virtual ICollection<Discount> Discounts { get; set; } = new List<Discount>();

    public virtual Organization Organization { get; set; } = null!;

    public virtual Place Place { get; set; } = null!;

    public virtual ICollection<PlaceReservation> PlaceReservations { get; set; } = new List<PlaceReservation>();
}

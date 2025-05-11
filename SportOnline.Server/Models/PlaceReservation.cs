using System;
using System.Collections.Generic;

namespace SportOnline.Server.Models;

public partial class PlaceReservation
{
    public long Id { get; set; }

    public DateTime ReserveDate { get; set; }

    public DateTime ExpirationDate { get; set; }

    public DateTime RegistrationDate { get; set; }

    public long PlaceId { get; set; }

    public long PlaceTimeTableId { get; set; }

    public bool IsSettled { get; set; }

    public long OrganizationDiscountId { get; set; }

    public virtual OrganizationDiscount OrganizationDiscount { get; set; } = null!;

    public virtual Place Place { get; set; } = null!;

    public virtual PlaceTimeTable PlaceTimeTable { get; set; } = null!;
}

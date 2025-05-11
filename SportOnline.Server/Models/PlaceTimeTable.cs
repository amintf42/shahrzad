using System;
using System.Collections.Generic;

namespace SportOnline.Server.Models;

public partial class PlaceTimeTable
{
    public long Id { get; set; }

    public TimeOnly StartTime { get; set; }

    public long ClassDurationId { get; set; }

    public long PlaceId { get; set; }

    public virtual ClassDuration ClassDuration { get; set; } = null!;

    public virtual Place Place { get; set; } = null!;

    public virtual ICollection<PlaceRental> PlaceRentals { get; set; } = new List<PlaceRental>();

    public virtual ICollection<PlaceReservation> PlaceReservations { get; set; } = new List<PlaceReservation>();
}

using System;
using System.Collections.Generic;

namespace SportOnline.Server.Models;

public partial class ClassReservation
{
    public long Id { get; set; }

    public DateTime RegisterDate { get; set; }

    public DateTime? ConfirmationDate { get; set; }

    public long ClassId { get; set; }

    public long AthleteId { get; set; }

    public string Mobile { get; set; } = null!;

    public long StoreId { get; set; }

    public Guid TrackingCode { get; set; }

    public long Status { get; set; }

    public long? AthleteClassId { get; set; }

    public string? ReferenceCode { get; set; }

    public string? TransactionId { get; set; }

    public double? ServicePrice { get; set; }

    public long ComplexId { get; set; }

    public virtual Athlete Athlete { get; set; } = null!;

    public virtual AthleteClass? AthleteClass { get; set; }

    public virtual Class Class { get; set; } = null!;

    public virtual Complex Complex { get; set; } = null!;

    public virtual EnumerableValue StatusNavigation { get; set; } = null!;

    public virtual Store Store { get; set; } = null!;
}

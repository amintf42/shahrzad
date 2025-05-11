using System;
using System.Collections.Generic;

namespace SportOnline.Server.Models;

public partial class AthleteClass
{
    public long Id { get; set; }

    public long AthleteId { get; set; }

    public long ClassId { get; set; }

    public DateTime RegisterDate { get; set; }

    public long? TransactionId { get; set; }

    public long UsedSession { get; set; }

    public long? ComplexId { get; set; }

    public long? ClientId { get; set; }

    public long? UserId { get; set; }

    public bool? IsNotInMidTerm { get; set; }

    public DateTime? CancelationDate { get; set; }

    public virtual Athlete Athlete { get; set; } = null!;

    public virtual Class Class { get; set; } = null!;

    public virtual ICollection<ClassReservation> ClassReservations { get; set; } = new List<ClassReservation>();

    public virtual Transaction? Transaction { get; set; }

    public virtual User? User { get; set; }
}

using System;
using System.Collections.Generic;

namespace SportOnline.Server.Models;

public partial class Class
{
    public long Id { get; set; }

    public string Title { get; set; } = null!;

    public DateTime StartDate { get; set; }

    public DateTime FinishDate { get; set; }

    public double Price { get; set; }

    public long Capacity { get; set; }

    public TimeOnly StartTime { get; set; }

    public long CourseId { get; set; }

    public long SchaduleId { get; set; }

    public long? CoachId { get; set; }

    public long SessionCount { get; set; }

    public long ClassTypeId { get; set; }

    public long ClassDurationId { get; set; }

    public string Days { get; set; } = null!;

    public long? RemainingCapacity { get; set; }

    public TimeOnly? UsageDuration { get; set; }

    public bool IsActive { get; set; }

    public long? Limitation { get; set; }

    public long? PredictableCapacity { get; set; }

    public long? PlaceTimeTableId { get; set; }

    public virtual ICollection<AthleteClass> AthleteClasses { get; set; } = new List<AthleteClass>();

    public virtual ClassDuration ClassDuration { get; set; } = null!;

    public virtual ICollection<ClassReservation> ClassReservations { get; set; } = new List<ClassReservation>();

    public virtual EnumerableValue ClassType { get; set; } = null!;

    public virtual Coach? Coach { get; set; }

    public virtual Course Course { get; set; } = null!;

    public virtual ICollection<ElectronicPaymentLog> ElectronicPaymentLogs { get; set; } = new List<ElectronicPaymentLog>();

    public virtual ICollection<ElectronicPayment> ElectronicPayments { get; set; } = new List<ElectronicPayment>();

    public virtual EnumerableValue? LimitationNavigation { get; set; }

    public virtual Schadule Schadule { get; set; } = null!;

    public virtual ICollection<Session> Sessions { get; set; } = new List<Session>();

    public virtual ICollection<Ticket> Tickets { get; set; } = new List<Ticket>();

    public virtual ICollection<WalletPaymentLog> WalletPaymentLogs { get; set; } = new List<WalletPaymentLog>();

    public virtual ICollection<WalletPayment> WalletPayments { get; set; } = new List<WalletPayment>();
}

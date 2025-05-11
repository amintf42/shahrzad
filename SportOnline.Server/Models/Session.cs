using System;
using System.Collections.Generic;

namespace SportOnline.Server.Models;

public partial class Session
{
    public long Id { get; set; }

    public long ClassId { get; set; }

    public DateTime FinishTime { get; set; }

    public DateTime StartTime { get; set; }

    public long? RemainingCapacity { get; set; }

    public virtual ICollection<Attendance> Attendances { get; set; } = new List<Attendance>();

    public virtual Class Class { get; set; } = null!;

    public virtual ICollection<TicketReservation> TicketReservations { get; set; } = new List<TicketReservation>();

    public virtual ICollection<Ticket> Tickets { get; set; } = new List<Ticket>();
}

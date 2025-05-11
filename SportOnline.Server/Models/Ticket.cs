using System;
using System.Collections.Generic;

namespace SportOnline.Server.Models;

public partial class Ticket
{
    public long Id { get; set; }

    public long ClassId { get; set; }

    public long TransactionId { get; set; }

    public DateTime TicketDate { get; set; }

    public long? TicketCount { get; set; }

    public long? ClientId { get; set; }

    public long? ComplexId { get; set; }

    public long? SessionId { get; set; }

    public long? UserId { get; set; }

    public bool? IsPrinted { get; set; }

    public DateTime? CancelationDate { get; set; }

    public string? TicketGuid { get; set; }

    public bool IsUsed { get; set; }

    public virtual Class Class { get; set; } = null!;

    public virtual Complex? Complex { get; set; }

    public virtual Session? Session { get; set; }

    public virtual ICollection<TicketReservation> TicketReservations { get; set; } = new List<TicketReservation>();

    public virtual Transaction Transaction { get; set; } = null!;
}

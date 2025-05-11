using System;
using System.Collections.Generic;

namespace SportOnline.Server.Models;

public partial class TicketReservation
{
    public long Id { get; set; }

    public DateTime RegisterDate { get; set; }

    public DateTime? ConfirmationDate { get; set; }

    public long SessionId { get; set; }

    public string Mobile { get; set; } = null!;

    public long StoreId { get; set; }

    public Guid TrackingCode { get; set; }

    public long Status { get; set; }

    public long? TicketId { get; set; }

    public string? ReferenceCode { get; set; }

    public string? TransactionId { get; set; }

    public double ServicePrice { get; set; }

    public long Count { get; set; }

    public long? ComplexId { get; set; }

    public string? WalletTrackingId { get; set; }

    public bool? IsPrinted { get; set; }

    public virtual Complex? Complex { get; set; }

    public virtual Session Session { get; set; } = null!;

    public virtual EnumerableValue StatusNavigation { get; set; } = null!;

    public virtual Store Store { get; set; } = null!;

    public virtual Ticket? Ticket { get; set; }
}

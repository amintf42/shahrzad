using System;
using System.Collections.Generic;

namespace SportOnline.Server.Models;

public partial class ReservationView
{
    public long ReservationId { get; set; }

    public DateTime RegisterDate { get; set; }

    public DateTime? ConfirmationDate { get; set; }

    public long SessionId { get; set; }

    public string Mobile { get; set; } = null!;

    public Guid TrackingCode { get; set; }

    public long? TicketId { get; set; }

    public string? ReferenceCode { get; set; }

    public string? TransactionId { get; set; }

    public double ServicePrice { get; set; }

    public long Count { get; set; }

    public string? WalletTrackingId { get; set; }

    public long Status { get; set; }

    public string StatusTitle { get; set; } = null!;

    public long StoreId { get; set; }

    public string StoreTitle { get; set; } = null!;

    public long? ComplexId { get; set; }

    public string ComplexTitle { get; set; } = null!;
}

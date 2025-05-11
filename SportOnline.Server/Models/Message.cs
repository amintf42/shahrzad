using System;
using System.Collections.Generic;

namespace SportOnline.Server.Models;

public partial class Message
{
    public long Id { get; set; }

    public long Sender { get; set; }

    public string Title { get; set; } = null!;

    public string Description { get; set; } = null!;

    public DateTime FromDate { get; set; }

    public DateTime ToDate { get; set; }

    public bool IsViewPerson { get; set; }

    public long? ComplexId { get; set; }

    public long? TicketReservationId { get; set; }

    public virtual User SenderNavigation { get; set; } = null!;
}

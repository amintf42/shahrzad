using System;
using System.Collections.Generic;

namespace SportOnline.Server.Models;

public partial class Credit
{
    public long Id { get; set; }

    public long? CardTypeId { get; set; }

    public double CreditAmount { get; set; }

    public long Number { get; set; }

    public DateTime ExpierationDateLimit { get; set; }

    public long OrganizationId { get; set; }

    public string InvoiceNumber { get; set; } = null!;

    public string LetterId { get; set; } = null!;

    public string? CardSeviceIds { get; set; }

    public long? SerialNumberPrifix { get; set; }

    public long? Discount { get; set; }

    public long? TrainingDiscount { get; set; }

    public long? EntertainmentDiscount { get; set; }

    public long? MaximumInDays { get; set; }

    public long? MaximumInMounth { get; set; }

    public string? Settelment { get; set; }

    public virtual CardType? CardType { get; set; }

    public virtual Organization Organization { get; set; } = null!;
}

using System;
using System.Collections.Generic;

namespace SportOnline.Server.Models;

public partial class PaymentType
{
    public long Id { get; set; }

    public string Title { get; set; } = null!;

    public bool IsActive { get; set; }

    public string? Description { get; set; }

    public virtual ICollection<CardType> CardTypes { get; set; } = new List<CardType>();

    public virtual ICollection<Payment> Payments { get; set; } = new List<Payment>();
}

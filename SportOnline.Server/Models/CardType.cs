using System;
using System.Collections.Generic;

namespace SportOnline.Server.Models;

public partial class CardType
{
    public long Id { get; set; }

    public string Title { get; set; } = null!;

    public long MaximumInDays { get; set; }

    public long MaximumInMounth { get; set; }

    public string? CardSeviceIds { get; set; }

    public long? EntertainmentDiscount { get; set; }

    public long? TrainingDiscount { get; set; }

    public bool? OutSourcing { get; set; }

    public long? PaymentTypeId { get; set; }

    public virtual ICollection<Credit> Credits { get; set; } = new List<Credit>();

    public virtual PaymentType? PaymentType { get; set; }
}

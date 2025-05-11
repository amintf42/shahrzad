using System;
using System.Collections.Generic;

namespace SportOnline.Server.Models;

public partial class GiveBackMoney
{
    public long Id { get; set; }

    public long TransactionId { get; set; }

    public string? Detail { get; set; }

    public double? Amount { get; set; }

    public long? AttachmentId { get; set; }

    public double? TotalAmount { get; set; }

    public virtual Transaction Transaction { get; set; } = null!;
}

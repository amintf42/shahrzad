using System;
using System.Collections.Generic;

namespace SportOnline.Server.Models;

public partial class WalletPayment
{
    public long Id { get; set; }

    public string? Stan { get; set; }

    public string? Rrn { get; set; }

    public DateTime PayDate { get; set; }

    public long Amount { get; set; }

    public long? ComplexId { get; set; }

    public long? ClassId { get; set; }

    public long? TransactionId { get; set; }

    public long Status { get; set; }

    public string CellPhone { get; set; } = null!;

    public virtual Class Class { get; set; } = null!;

    public virtual Complex Complex { get; set; } = null!;

    public virtual EnumerableValue StatusNavigation { get; set; } = null!;

    public virtual Transaction? Transaction { get; set; }
}

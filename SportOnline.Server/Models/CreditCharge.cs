using System;
using System.Collections.Generic;

namespace SportOnline.Server.Models;

public partial class CreditCharge
{
    public long Id { get; set; }

    public DateTime LastUpdate { get; set; }

    public double Amount { get; set; }

    public double TotalAmount { get; set; }

    public string User { get; set; } = null!;

    public long CreditCardId { get; set; }

    public long? ChargeTypeId { get; set; }

    public long? ClientId { get; set; }

    public long? TransactionId { get; set; }

    public long? ComplexId { get; set; }

    public long? Usage { get; set; }

    public virtual EnumerableValue? ChargeType { get; set; }

    public virtual Transaction? Transaction { get; set; }

    public virtual EnumerableValue? UsageNavigation { get; set; }
}

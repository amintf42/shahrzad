using System;
using System.Collections.Generic;

namespace SportOnline.Server.Models;

public partial class CreditChargeConfirmation
{
    public long Id { get; set; }

    public DateTime LastUpdate { get; set; }

    public double Amount { get; set; }

    public double TotalAmount { get; set; }

    public long UserId { get; set; }

    public long CreditCardId { get; set; }

    public bool IsConfirmed { get; set; }

    public virtual CreditCard CreditCard { get; set; } = null!;

    public virtual User User { get; set; } = null!;
}

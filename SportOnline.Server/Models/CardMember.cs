using System;
using System.Collections.Generic;

namespace SportOnline.Server.Models;

public partial class CardMember
{
    public long Id { get; set; }

    public string? CardSerialNumber { get; set; }

    public string NationalCode { get; set; } = null!;

    public string FirstName { get; set; } = null!;

    public string LastName { get; set; } = null!;

    public virtual ICollection<CreditCard> CreditCards { get; set; } = new List<CreditCard>();
}

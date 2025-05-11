using System;
using System.Collections.Generic;

namespace SportOnline.Server.Models;

public partial class ComplexFinancialManager
{
    public long Id { get; set; }

    public long UserId { get; set; }

    public long ComplexId { get; set; }

    public virtual Complex Complex { get; set; } = null!;

    public virtual User User { get; set; } = null!;
}

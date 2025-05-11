using System;
using System.Collections.Generic;

namespace SportOnline.Server.Models;

public partial class CardIdentifier
{
    public long Id { get; set; }

    public string Identifier { get; set; } = null!;

    public bool IsUsed { get; set; }
}

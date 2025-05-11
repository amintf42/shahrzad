using System;
using System.Collections.Generic;

namespace SportOnline.Server.Models;

public partial class PlayerTeam
{
    public long Id { get; set; }

    public long PlayerId { get; set; }

    public long TeamId { get; set; }

    public bool IsActive { get; set; }

    public virtual Player Player { get; set; } = null!;

    public virtual Team Team { get; set; } = null!;
}

using System;
using System.Collections.Generic;

namespace SportOnline.Server.Models;

public partial class TournamentTeam
{
    public long Id { get; set; }

    public long TeamId { get; set; }

    public long TournamentDetailId { get; set; }

    public string? Ranking { get; set; }

    public virtual Team Team { get; set; } = null!;

    public virtual TournamentDetail TournamentDetail { get; set; } = null!;
}

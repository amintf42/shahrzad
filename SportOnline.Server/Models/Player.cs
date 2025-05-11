using System;
using System.Collections.Generic;

namespace SportOnline.Server.Models;

public partial class Player
{
    public long Id { get; set; }

    public long? Height { get; set; }

    public long? Weight { get; set; }

    public long PersonId { get; set; }

    public long TournamentId { get; set; }

    public bool IsNotChampion { get; set; }

    public bool HasNoBackgroundDisease { get; set; }

    public virtual Person Person { get; set; } = null!;

    public virtual ICollection<PlayerCompetition> PlayerCompetitions { get; set; } = new List<PlayerCompetition>();

    public virtual ICollection<PlayerTeam> PlayerTeams { get; set; } = new List<PlayerTeam>();

    public virtual Tournament Tournament { get; set; } = null!;
}

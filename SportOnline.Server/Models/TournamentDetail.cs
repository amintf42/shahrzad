using System;
using System.Collections.Generic;

namespace SportOnline.Server.Models;

public partial class TournamentDetail
{
    public long Id { get; set; }

    public long TournamentLevel { get; set; }

    public long FeidInformationId { get; set; }

    public long AreaId { get; set; }

    public long TournamentId { get; set; }

    public virtual Area Area { get; set; } = null!;

    public virtual ICollection<Match> Matches { get; set; } = new List<Match>();

    public virtual Tournament Tournament { get; set; } = null!;

    public virtual EnumerableValue TournamentLevelNavigation { get; set; } = null!;

    public virtual ICollection<TournamentTeam> TournamentTeams { get; set; } = new List<TournamentTeam>();
}

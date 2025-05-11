using System;
using System.Collections.Generic;

namespace SportOnline.Server.Models;

public partial class Team
{
    public long Id { get; set; }

    public string TeamName { get; set; } = null!;

    public long? CoachId { get; set; }

    public long AreaId { get; set; }

    public long Status { get; set; }

    public long? ManagerId { get; set; }

    public long TeamLevel { get; set; }

    public long FieldInformationId { get; set; }

    public long? TournamentId { get; set; }

    public virtual Area Area { get; set; } = null!;

    public virtual CoachCompetition? Coach { get; set; }

    public virtual FieldInformation FieldInformation { get; set; } = null!;

    public virtual Manager? Manager { get; set; }

    public virtual ICollection<MatchTeamScore> MatchTeamScores { get; set; } = new List<MatchTeamScore>();

    public virtual ICollection<PlayerTeam> PlayerTeams { get; set; } = new List<PlayerTeam>();

    public virtual EnumerableValue StatusNavigation { get; set; } = null!;

    public virtual EnumerableValue TeamLevelNavigation { get; set; } = null!;

    public virtual Tournament? Tournament { get; set; }

    public virtual ICollection<TournamentTeam> TournamentTeams { get; set; } = new List<TournamentTeam>();
}

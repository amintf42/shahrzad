using System;
using System.Collections.Generic;

namespace SportOnline.Server.Models;

public partial class Match
{
    public long Id { get; set; }

    public DateTime StartDate { get; set; }

    public long Status { get; set; }

    public string? Winner { get; set; }

    public long TournamentDetailId { get; set; }

    public string Draw { get; set; } = null!;

    public long RefreeId { get; set; }

    public long MedicineId { get; set; }

    public string? ComplexTitle { get; set; }

    public DateTime FinishDate { get; set; }

    public virtual ICollection<MatchTeamScore> MatchTeamScores { get; set; } = new List<MatchTeamScore>();

    public virtual Medicine Medicine { get; set; } = null!;

    public virtual EnumerableValue StatusNavigation { get; set; } = null!;

    public virtual TournamentDetail TournamentDetail { get; set; } = null!;
}

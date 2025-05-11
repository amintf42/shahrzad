using System;
using System.Collections.Generic;

namespace SportOnline.Server.Models;

public partial class Tournament
{
    public long Id { get; set; }

    public string Name { get; set; } = null!;

    public DateTime StartDate { get; set; }

    public DateTime FinishDate { get; set; }

    public virtual ICollection<CoachCompetition> CoachCompetitions { get; set; } = new List<CoachCompetition>();

    public virtual ICollection<Manager> Managers { get; set; } = new List<Manager>();

    public virtual ICollection<Medicine> Medicines { get; set; } = new List<Medicine>();

    public virtual ICollection<Player> Players { get; set; } = new List<Player>();

    public virtual ICollection<Referee> Referees { get; set; } = new List<Referee>();

    public virtual ICollection<Team> Teams { get; set; } = new List<Team>();

    public virtual ICollection<TournamentDetail> TournamentDetails { get; set; } = new List<TournamentDetail>();
}

using System;
using System.Collections.Generic;

namespace SportOnline.Server.Models;

public partial class Area
{
    public long Id { get; set; }

    public string Title { get; set; } = null!;

    public long DistrictId { get; set; }

    public virtual District District { get; set; } = null!;

    public virtual ICollection<Person> People { get; set; } = new List<Person>();

    public virtual ICollection<Team> Teams { get; set; } = new List<Team>();

    public virtual ICollection<TournamentDetail> TournamentDetails { get; set; } = new List<TournamentDetail>();
}

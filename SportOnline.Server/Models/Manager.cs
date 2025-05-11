using System;
using System.Collections.Generic;

namespace SportOnline.Server.Models;

public partial class Manager
{
    public long Id { get; set; }

    public string? Describtion { get; set; }

    public long PersonId { get; set; }

    public long? TournamentId { get; set; }

    public virtual Person Person { get; set; } = null!;

    public virtual ICollection<Team> Teams { get; set; } = new List<Team>();

    public virtual Tournament? Tournament { get; set; }
}

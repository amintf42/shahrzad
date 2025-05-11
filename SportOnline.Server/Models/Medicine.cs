using System;
using System.Collections.Generic;

namespace SportOnline.Server.Models;

public partial class Medicine
{
    public long Id { get; set; }

    public long? UserId { get; set; }

    public long MedicineType { get; set; }

    public long PersonId { get; set; }

    public long? TournamentId { get; set; }

    public virtual ICollection<Match> Matches { get; set; } = new List<Match>();

    public virtual EnumerableValue MedicineTypeNavigation { get; set; } = null!;

    public virtual Person Person { get; set; } = null!;

    public virtual Tournament? Tournament { get; set; }

    public virtual User? User { get; set; }
}

using System;
using System.Collections.Generic;

namespace SportOnline.Server.Models;

public partial class FieldInformation
{
    public long Id { get; set; }

    public long FieldId { get; set; }

    public long AgeGroup { get; set; }

    public long Gender { get; set; }

    public long CompetitionType { get; set; }

    public long MinimumMemberCount { get; set; }

    public long MaximumMemberCount { get; set; }

    public string Year { get; set; } = null!;

    public virtual AgeGroup AgeGroupNavigation { get; set; } = null!;

    public virtual EnumerableValue CompetitionTypeNavigation { get; set; } = null!;

    public virtual FieldCompetition Field { get; set; } = null!;

    public virtual EnumerableValue GenderNavigation { get; set; } = null!;

    public virtual ICollection<PlayerCompetition> PlayerCompetitions { get; set; } = new List<PlayerCompetition>();

    public virtual ICollection<Team> Teams { get; set; } = new List<Team>();
}

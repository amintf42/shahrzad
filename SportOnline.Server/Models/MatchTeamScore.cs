using System;
using System.Collections.Generic;

namespace SportOnline.Server.Models;

public partial class MatchTeamScore
{
    public long Id { get; set; }

    public long? MatchId { get; set; }

    public long? TeamId { get; set; }

    public long? Score { get; set; }

    public virtual Match? Match { get; set; }

    public virtual Team? Team { get; set; }
}

using System;
using System.Collections.Generic;

namespace SportOnline.Server.Models;

public partial class PlayerCompetition
{
    public long Id { get; set; }

    public long PlayerId { get; set; }

    public long FieldInformationId { get; set; }

    public virtual FieldInformation FieldInformation { get; set; } = null!;

    public virtual Player Player { get; set; } = null!;
}

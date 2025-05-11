using System;
using System.Collections.Generic;

namespace SportOnline.Server.Models;

public partial class ModificationLog
{
    public long Id { get; set; }

    public string EntityName { get; set; } = null!;

    public long RecordId { get; set; }

    public string ChangeType { get; set; } = null!;

    public DateTime ChangeTime { get; set; }

    public long ModifierId { get; set; }

    public string? RecordData { get; set; }

    public string? ClientIp { get; set; }

    public virtual User Modifier { get; set; } = null!;
}

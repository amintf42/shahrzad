using System;
using System.Collections.Generic;

namespace SportOnline.Server.Models;

public partial class DraftSession
{
    public long Id { get; set; }

    public long ClassId { get; set; }

    public DateTime FinishTime { get; set; }

    public DateTime StartTime { get; set; }

    public long? RemainingCapacity { get; set; }
}

using System;
using System.Collections.Generic;

namespace SportOnline.Server.Models;

public partial class MartyrsStatus
{
    public long Id { get; set; }

    public long MartyrsInformationId { get; set; }

    public DateTime StatusDate { get; set; }

    public string? Description { get; set; }

    public long? UserId { get; set; }

    public string? Command { get; set; }

    public long StatusId { get; set; }

    public virtual MartyrsInformation MartyrsInformation { get; set; } = null!;

    public virtual EnumerableValue Status { get; set; } = null!;

    public virtual User? User { get; set; }
}

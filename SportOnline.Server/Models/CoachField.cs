using System;
using System.Collections.Generic;

namespace SportOnline.Server.Models;

public partial class CoachField
{
    public long Id { get; set; }

    public long CoachId { get; set; }

    public long FieldId { get; set; }

    public long CoachDegree { get; set; }

    public DateTime ExpireDate { get; set; }

    public string? TechnicalCode { get; set; }

    public virtual Coach Coach { get; set; } = null!;

    public virtual Field Field { get; set; } = null!;
}

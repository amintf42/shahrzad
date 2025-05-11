using System;
using System.Collections.Generic;

namespace SportOnline.Server.Models;

public partial class CoachingCertificate
{
    public long Id { get; set; }

    public long FieldId { get; set; }

    public long CoachingDegree { get; set; }

    public DateTime GraduationDate { get; set; }

    public DateTime ExpireDate { get; set; }

    public long CoachInfoId { get; set; }

    public long? TechnicalCode { get; set; }

    public long? State { get; set; }

    public virtual CoachInformation CoachInfo { get; set; } = null!;

    public virtual EnumerableValue CoachingDegreeNavigation { get; set; } = null!;

    public virtual Field Field { get; set; } = null!;
}

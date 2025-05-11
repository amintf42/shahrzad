using System;
using System.Collections.Generic;

namespace SportOnline.Server.Models;

public partial class CoachAcademic
{
    public long Id { get; set; }

    public string Evidence { get; set; } = null!;

    public string StudyTitle { get; set; } = null!;

    public long PlaceOfDegree { get; set; }

    public DateTime DateOfDegree { get; set; }

    public long CoachInfoId { get; set; }

    public long FieldId { get; set; }

    public virtual CoachInformation CoachInfo { get; set; } = null!;

    public virtual City PlaceOfDegreeNavigation { get; set; } = null!;
}

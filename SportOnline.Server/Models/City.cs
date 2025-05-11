using System;
using System.Collections.Generic;

namespace SportOnline.Server.Models;

public partial class City
{
    public long Id { get; set; }

    public string Province { get; set; } = null!;

    public string Cities { get; set; } = null!;

    public virtual ICollection<CoachAcademic> CoachAcademics { get; set; } = new List<CoachAcademic>();

    public virtual ICollection<CoachInformation> CoachInformations { get; set; } = new List<CoachInformation>();

    public virtual ICollection<CoachSpouse> CoachSpouses { get; set; } = new List<CoachSpouse>();

    public virtual ICollection<MartyrsInformation> MartyrsInformations { get; set; } = new List<MartyrsInformation>();
}

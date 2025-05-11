using System;
using System.Collections.Generic;

namespace SportOnline.Server.Models;

public partial class Field
{
    public long Id { get; set; }

    public string? Code { get; set; }

    public string Title { get; set; } = null!;

    public string? Description { get; set; }

    public long GroupId { get; set; }

    public virtual ICollection<CoachField> CoachFields { get; set; } = new List<CoachField>();

    public virtual ICollection<CoachNoneOrganization> CoachNoneOrganizations { get; set; } = new List<CoachNoneOrganization>();

    public virtual ICollection<CoachOrganization> CoachOrganizations { get; set; } = new List<CoachOrganization>();

    public virtual ICollection<CoachingCertificate> CoachingCertificates { get; set; } = new List<CoachingCertificate>();

    public virtual ICollection<Course> Courses { get; set; } = new List<Course>();

    public virtual ICollection<FieldTendency> FieldTendencies { get; set; } = new List<FieldTendency>();

    public virtual EnumerableValue Group { get; set; } = null!;
}

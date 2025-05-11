using System;
using System.Collections.Generic;

namespace SportOnline.Server.Models;

public partial class Course
{
    public long Id { get; set; }

    public long Type { get; set; }

    public long Gender { get; set; }

    public long? CourseLevel { get; set; }

    public long FieldId { get; set; }

    public long? FieldTendencyId { get; set; }

    public string? Description { get; set; }

    public virtual ICollection<ClassTariff> ClassTariffs { get; set; } = new List<ClassTariff>();

    public virtual ICollection<Class> Classes { get; set; } = new List<Class>();

    public virtual ICollection<CoachCourse> CoachCourses { get; set; } = new List<CoachCourse>();

    public virtual EnumerableValue? CourseLevelNavigation { get; set; }

    public virtual ICollection<DraftClassTariff> DraftClassTariffs { get; set; } = new List<DraftClassTariff>();

    public virtual ICollection<DraftClass> DraftClasses { get; set; } = new List<DraftClass>();

    public virtual Field Field { get; set; } = null!;

    public virtual FieldTendency? FieldTendency { get; set; }

    public virtual EnumerableValue GenderNavigation { get; set; } = null!;

    public virtual ICollection<Service> Services { get; set; } = new List<Service>();

    public virtual EnumerableValue TypeNavigation { get; set; } = null!;
}

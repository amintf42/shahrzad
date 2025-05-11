using System;
using System.Collections.Generic;

namespace SportOnline.Server.Models;

public partial class Coach
{
    public long Id { get; set; }

    public DateTime RegisterDate { get; set; }

    public string NationalCode { get; set; } = null!;

    public string LastName { get; set; } = null!;

    public string FirstName { get; set; } = null!;

    public string? MailAddress { get; set; }

    public string? Address { get; set; }

    public string? CellPhone { get; set; }

    public string? Phone { get; set; }

    public long Gender { get; set; }

    public DateTime? BirthDay { get; set; }

    public long? ImageId { get; set; }

    public string? InsuranceCode { get; set; }

    public string? AccountNumber { get; set; }

    public bool IsInBlackList { get; set; }

    public string? BlackListDescription { get; set; }

    public long? BlackListAttachmentId { get; set; }

    public string? PersonnelCode { get; set; }

    public virtual ICollection<Class> Classes { get; set; } = new List<Class>();

    public virtual ICollection<CoachComplex> CoachComplexes { get; set; } = new List<CoachComplex>();

    public virtual ICollection<CoachCourse> CoachCourses { get; set; } = new List<CoachCourse>();

    public virtual ICollection<CoachField> CoachFields { get; set; } = new List<CoachField>();

    public virtual ICollection<DraftClass> DraftClasses { get; set; } = new List<DraftClass>();
}

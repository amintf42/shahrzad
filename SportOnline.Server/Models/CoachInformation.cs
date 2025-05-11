using System;
using System.Collections.Generic;

namespace SportOnline.Server.Models;

public partial class CoachInformation
{
    public long Id { get; set; }

    public string FirstName { get; set; } = null!;

    public string LastName { get; set; } = null!;

    public string NationalCode { get; set; } = null!;

    public string IdentityCode { get; set; } = null!;

    public string? FatherName { get; set; }

    public DateTime BirthDate { get; set; }

    public long PlaceOfIssue { get; set; }

    public long MaritalState { get; set; }

    public long Gender { get; set; }

    public long Religion { get; set; }

    public string Sect { get; set; } = null!;

    public long? MilitaryStatus { get; set; }

    public string? SacrificeStatus { get; set; }

    public long? InsuranceHistory { get; set; }

    public string? PhoneNumber { get; set; }

    public string MobileNumber { get; set; } = null!;

    public string? EmergencyPhone { get; set; }

    public string Address { get; set; } = null!;

    public string? EmailAddress { get; set; }

    public string Username { get; set; } = null!;

    public long ConfirmationStatus { get; set; }

    public bool IsConfirm { get; set; }

    public long? Status { get; set; }

    public long? Children { get; set; }

    public string? PassportNo { get; set; }

    public string? AddictionLetterGuid { get; set; }

    public string? BackgroundCheckLetterGuid { get; set; }

    public DateTime? InvitationDate { get; set; }

    public double? TotalAmount { get; set; }

    public string? PromissoryNote { get; set; }

    public string? AddictionLetterNo { get; set; }

    public string? BackgroundCheckLetterNo { get; set; }

    public virtual ICollection<CartablCoachingStatus> CartablCoachingStatuses { get; set; } = new List<CartablCoachingStatus>();

    public virtual ICollection<CoachAcademic> CoachAcademics { get; set; } = new List<CoachAcademic>();

    public virtual ICollection<CoachAccount> CoachAccounts { get; set; } = new List<CoachAccount>();

    public virtual ICollection<CoachAttachment> CoachAttachments { get; set; } = new List<CoachAttachment>();

    public virtual ICollection<CoachIntroduce> CoachIntroduces { get; set; } = new List<CoachIntroduce>();

    public virtual ICollection<CoachNoneOrganization> CoachNoneOrganizations { get; set; } = new List<CoachNoneOrganization>();

    public virtual ICollection<CoachOrganization> CoachOrganizations { get; set; } = new List<CoachOrganization>();

    public virtual ICollection<CoachSpouse> CoachSpouses { get; set; } = new List<CoachSpouse>();

    public virtual ICollection<CoachWorkflow> CoachWorkflows { get; set; } = new List<CoachWorkflow>();

    public virtual ICollection<CoachingCertificate> CoachingCertificates { get; set; } = new List<CoachingCertificate>();

    public virtual EnumerableValue GenderNavigation { get; set; } = null!;

    public virtual EnumerableValue MaritalStateNavigation { get; set; } = null!;

    public virtual EnumerableValue? MilitaryStatusNavigation { get; set; }

    public virtual City PlaceOfIssueNavigation { get; set; } = null!;

    public virtual EnumerableValue ReligionNavigation { get; set; } = null!;

    public virtual EnumerableValue? StatusNavigation { get; set; }
}

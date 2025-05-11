using System;
using System.Collections.Generic;

namespace SportOnline.Server.Models;

public partial class MartyrsInformation
{
    public long Id { get; set; }

    public string FirstName { get; set; } = null!;

    public string LastName { get; set; } = null!;

    public string NationalCode { get; set; } = null!;

    public string IdentityCode { get; set; } = null!;

    public string FatherName { get; set; } = null!;

    public DateTime BirthDate { get; set; }

    public long PlaceOfIssue { get; set; }

    public long MaritalState { get; set; }

    public long Gender { get; set; }

    public long Religion { get; set; }

    public string Sect { get; set; } = null!;

    public long? MilitaryState { get; set; }

    public string? PhoneNumber { get; set; }

    public string MobileNumber { get; set; } = null!;

    public string? EmergencyPhone { get; set; }

    public string Address { get; set; } = null!;

    public string? EmailAdress { get; set; }

    public string? UserName { get; set; }

    public long? Status { get; set; }

    public long? ComplexId { get; set; }

    public long TypeOfService { get; set; }

    public string ParishId { get; set; } = null!;

    public string? TypeOfVetern { get; set; }

    public string? PercentOfVetern { get; set; }

    public string? RatioWithMartyrs { get; set; }

    public string? TypeOfDisability { get; set; }

    public DateTime? InvitationDate { get; set; }

    public virtual Complex? Complex { get; set; }

    public virtual EnumerableValue GenderNavigation { get; set; } = null!;

    public virtual EnumerableValue MaritalStateNavigation { get; set; } = null!;

    public virtual ICollection<MartyrsAttachment> MartyrsAttachments { get; set; } = new List<MartyrsAttachment>();

    public virtual ICollection<MartyrsDiscount> MartyrsDiscounts { get; set; } = new List<MartyrsDiscount>();

    public virtual ICollection<MartyrsStatus> MartyrsStatuses { get; set; } = new List<MartyrsStatus>();

    public virtual EnumerableValue? MilitaryStateNavigation { get; set; }

    public virtual City PlaceOfIssueNavigation { get; set; } = null!;

    public virtual EnumerableValue ReligionNavigation { get; set; } = null!;

    public virtual EnumerableValue? StatusNavigation { get; set; }

    public virtual EnumerableValue TypeOfServiceNavigation { get; set; } = null!;
}

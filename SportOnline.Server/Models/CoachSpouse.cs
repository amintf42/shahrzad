using System;
using System.Collections.Generic;

namespace SportOnline.Server.Models;

public partial class CoachSpouse
{
    public long Id { get; set; }

    public string FirstName { get; set; } = null!;

    public string LastName { get; set; } = null!;

    public string NationalCode { get; set; } = null!;

    public string IdentityCode { get; set; } = null!;

    public DateTime BirthDate { get; set; }

    public long PlaceOfIssue { get; set; }

    public string PhoneNumber { get; set; } = null!;

    public long CoachInfoId { get; set; }

    public virtual CoachInformation CoachInfo { get; set; } = null!;

    public virtual City PlaceOfIssueNavigation { get; set; } = null!;
}

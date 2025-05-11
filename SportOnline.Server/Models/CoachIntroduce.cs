using System;
using System.Collections.Generic;

namespace SportOnline.Server.Models;

public partial class CoachIntroduce
{
    public long Id { get; set; }

    public string FirstName { get; set; } = null!;

    public string LastName { get; set; } = null!;

    public string PhoneNumber { get; set; } = null!;

    public string? Address { get; set; }

    public long CoachInfoId { get; set; }

    public virtual CoachInformation CoachInfo { get; set; } = null!;
}

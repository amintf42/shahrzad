using System;
using System.Collections.Generic;

namespace SportOnline.Server.Models;

public partial class CoachAccount
{
    public long Id { get; set; }

    public string AccountNumber { get; set; } = null!;

    public string ShebaNumber { get; set; } = null!;

    public string BankBranchCode { get; set; } = null!;

    public long BankBranchName { get; set; }

    public long CoachInfoId { get; set; }

    public virtual EnumerableValue BankBranchNameNavigation { get; set; } = null!;

    public virtual CoachInformation CoachInfo { get; set; } = null!;
}

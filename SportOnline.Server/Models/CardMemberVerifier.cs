using System;
using System.Collections.Generic;

namespace SportOnline.Server.Models;

public partial class CardMemberVerifier
{
    public long Id { get; set; }

    public long Code { get; set; }

    public DateTime ExpierationDate { get; set; }

    public string Mobile { get; set; } = null!;

    public bool IsVerified { get; set; }
}

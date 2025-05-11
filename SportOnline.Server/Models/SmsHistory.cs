using System;
using System.Collections.Generic;

namespace SportOnline.Server.Models;

public partial class SmsHistory
{
    public long Id { get; set; }

    public string? CellPhone { get; set; }

    public DateTime Date { get; set; }

    public bool HasError { get; set; }

    public string Text { get; set; } = null!;

    public long? UserId { get; set; }
}

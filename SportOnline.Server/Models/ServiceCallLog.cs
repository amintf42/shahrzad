using System;
using System.Collections.Generic;

namespace SportOnline.Server.Models;

public partial class ServiceCallLog
{
    public long Id { get; set; }

    public string ServiceName { get; set; } = null!;

    public DateTime LogDate { get; set; }

    public string? ClientIp { get; set; }

    public string? Username { get; set; }

    public bool HasError { get; set; }

    public string? Input { get; set; }

    public string? Result { get; set; }
}

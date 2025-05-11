using System;
using System.Collections.Generic;

namespace SportOnline.Server.Models;

public partial class ServiceEntityLog
{
    public long Id { get; set; }

    public string EntityName { get; set; } = null!;

    public DateTime Date { get; set; }

    public string? Description { get; set; }

    public bool HasError { get; set; }
}

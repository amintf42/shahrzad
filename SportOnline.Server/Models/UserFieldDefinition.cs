using System;
using System.Collections.Generic;

namespace SportOnline.Server.Models;

public partial class UserFieldDefinition
{
    public long Id { get; set; }

    public string EntityName { get; set; } = null!;

    public string Caption { get; set; } = null!;

    public string InputControl { get; set; } = null!;

    public bool IsActive { get; set; }

    public bool IsMandatory { get; set; }

    public string? Options { get; set; }

    public string? Condition { get; set; }
}

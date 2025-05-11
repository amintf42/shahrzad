using System;
using System.Collections.Generic;

namespace SportOnline.Server.Models;

public partial class ApplicationSetting
{
    public long Id { get; set; }

    public string FieldName { get; set; } = null!;

    public string Caption { get; set; } = null!;

    public string InputControl { get; set; } = null!;

    public bool IsActive { get; set; }

    public bool IsMandatory { get; set; }

    public string? Value { get; set; }

    public string? Options { get; set; }

    public string? Condition { get; set; }
}

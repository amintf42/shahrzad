using System;
using System.Collections.Generic;

namespace SportOnline.Server.Models;

public partial class Asset
{
    public long Id { get; set; }

    public long Type { get; set; }

    public long ComplexId { get; set; }

    public string? Description { get; set; }

    public string Title { get; set; } = null!;

    public double? Dimensions { get; set; }

    public string? Posission { get; set; }

    public string? Accessories { get; set; }

    public virtual Complex Complex { get; set; } = null!;

    public virtual ICollection<Contract> Contracts { get; set; } = new List<Contract>();

    public virtual EnumerableValue TypeNavigation { get; set; } = null!;
}

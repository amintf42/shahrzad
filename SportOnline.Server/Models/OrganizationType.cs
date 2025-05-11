using System;
using System.Collections.Generic;

namespace SportOnline.Server.Models;

public partial class OrganizationType
{
    public long Id { get; set; }

    public string Title { get; set; } = null!;

    public string? Description { get; set; }

    public virtual ICollection<Organization> Organizations { get; set; } = new List<Organization>();
}

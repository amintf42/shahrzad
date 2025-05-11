using System;
using System.Collections.Generic;

namespace SportOnline.Server.Models;

public partial class SiteMap
{
    public long Id { get; set; }

    public string Title { get; set; } = null!;

    public string? ControlKey { get; set; }

    public long Indexer { get; set; }

    public bool IsSelectable { get; set; }

    public long? ParentId { get; set; }

    public string? Arguments { get; set; }

    public string? Description { get; set; }

    public bool IsInMenu { get; set; }
}

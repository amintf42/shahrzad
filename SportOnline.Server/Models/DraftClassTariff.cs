using System;
using System.Collections.Generic;

namespace SportOnline.Server.Models;

public partial class DraftClassTariff
{
    public long Id { get; set; }

    public long PlaceId { get; set; }

    public long CourseId { get; set; }

    public long SessionCount { get; set; }

    public double Price { get; set; }

    public long? Capacity { get; set; }

    public long? Status { get; set; }

    public virtual Course Course { get; set; } = null!;

    public virtual ICollection<DraftClass> DraftClasses { get; set; } = new List<DraftClass>();

    public virtual Place Place { get; set; } = null!;

    public virtual EnumerableValue? StatusNavigation { get; set; }
}

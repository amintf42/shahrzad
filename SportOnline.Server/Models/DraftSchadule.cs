using System;
using System.Collections.Generic;

namespace SportOnline.Server.Models;

public partial class DraftSchadule
{
    public long Id { get; set; }

    public long PlaceId { get; set; }

    public long Month { get; set; }

    public long Year { get; set; }

    public long? Status { get; set; }

    public virtual ICollection<DraftClass> DraftClasses { get; set; } = new List<DraftClass>();

    public virtual EnumerableValue MonthNavigation { get; set; } = null!;

    public virtual Place Place { get; set; } = null!;

    public virtual EnumerableValue? StatusNavigation { get; set; }
}

using System;
using System.Collections.Generic;

namespace SportOnline.Server.Models;

public partial class Schadule
{
    public long Id { get; set; }

    public long PlaceId { get; set; }

    public long Month { get; set; }

    public long Year { get; set; }

    public virtual ICollection<Class> Classes { get; set; } = new List<Class>();

    public virtual EnumerableValue MonthNavigation { get; set; } = null!;

    public virtual Place Place { get; set; } = null!;
}

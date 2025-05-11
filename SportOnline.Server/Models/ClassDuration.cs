using System;
using System.Collections.Generic;

namespace SportOnline.Server.Models;

public partial class ClassDuration
{
    public long Id { get; set; }

    public string Title { get; set; } = null!;

    public long Duration { get; set; }

    public virtual ICollection<Class> Classes { get; set; } = new List<Class>();

    public virtual ICollection<DraftClass> DraftClasses { get; set; } = new List<DraftClass>();

    public virtual ICollection<PlaceTimeTable> PlaceTimeTables { get; set; } = new List<PlaceTimeTable>();
}

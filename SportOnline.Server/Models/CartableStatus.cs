using System;
using System.Collections.Generic;

namespace SportOnline.Server.Models;

public partial class CartableStatus
{
    public long Id { get; set; }

    public DateTime StatusDate { get; set; }

    public string Description { get; set; } = null!;

    public long UserId { get; set; }

    public string Command { get; set; } = null!;

    public long StatusId { get; set; }

    public virtual ICollection<DraftClass> DraftClasses { get; set; } = new List<DraftClass>();

    public virtual EnumerableValue Status { get; set; } = null!;

    public virtual User User { get; set; } = null!;
}

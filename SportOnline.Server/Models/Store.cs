using System;
using System.Collections.Generic;

namespace SportOnline.Server.Models;

public partial class Store
{
    public long Id { get; set; }

    public string Title { get; set; } = null!;

    public Guid StoreKey { get; set; }

    public string DomainIp { get; set; } = null!;

    public double? DiscountPercentage { get; set; }

    public virtual ICollection<ClassReservation> ClassReservations { get; set; } = new List<ClassReservation>();

    public virtual ICollection<Inventory> Inventories { get; set; } = new List<Inventory>();

    public virtual ICollection<TicketReservation> TicketReservations { get; set; } = new List<TicketReservation>();

    public virtual ICollection<Transaction> Transactions { get; set; } = new List<Transaction>();
}

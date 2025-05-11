using System;
using System.Collections.Generic;

namespace SportOnline.Server.Models;

public partial class Place
{
    public long Id { get; set; }

    public string Title { get; set; } = null!;

    public long ComplexId { get; set; }

    public long? Type { get; set; }

    public long? Capacity { get; set; }

    public double? Dimensions { get; set; }

    public long? Area { get; set; }

    public string? Description { get; set; }

    public string? Ip { get; set; }

    public virtual ICollection<ClassTariff> ClassTariffs { get; set; } = new List<ClassTariff>();

    public virtual Complex Complex { get; set; } = null!;

    public virtual ICollection<DraftClassTariff> DraftClassTariffs { get; set; } = new List<DraftClassTariff>();

    public virtual ICollection<DraftSchadule> DraftSchadules { get; set; } = new List<DraftSchadule>();

    public virtual ICollection<OrganizationDiscount> OrganizationDiscounts { get; set; } = new List<OrganizationDiscount>();

    public virtual ICollection<PlaceRental> PlaceRentals { get; set; } = new List<PlaceRental>();

    public virtual ICollection<PlaceReservation> PlaceReservations { get; set; } = new List<PlaceReservation>();

    public virtual ICollection<PlaceTimeTable> PlaceTimeTables { get; set; } = new List<PlaceTimeTable>();

    public virtual ICollection<Placetariff> Placetariffs { get; set; } = new List<Placetariff>();

    public virtual ICollection<Schadule> Schadules { get; set; } = new List<Schadule>();

    public virtual EnumerableValue? TypeNavigation { get; set; }
}

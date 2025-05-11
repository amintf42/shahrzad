using System;
using System.Collections.Generic;

namespace SportOnline.Server.Models;

public partial class PlaceRental
{
    public long Id { get; set; }

    public string? ContractNumber { get; set; }

    public long PlaceId { get; set; }

    public DateTime StartDate { get; set; }

    public DateTime FinishDate { get; set; }

    public DateTime? ContractDate { get; set; }

    public decimal? RentAmount { get; set; }

    public long AthleteId { get; set; }

    public long? TransactionId { get; set; }

    public bool? IsActive { get; set; }

    public string? Post { get; set; }

    public string? Field { get; set; }

    public long? MemberCount { get; set; }

    public long? ClientId { get; set; }

    public long? ComplexId { get; set; }

    public long? UserId { get; set; }

    public long? PlaceTimeTableId { get; set; }

    public virtual Athlete Athlete { get; set; } = null!;

    public virtual Place Place { get; set; } = null!;

    public virtual PlaceTimeTable? PlaceTimeTable { get; set; }

    public virtual Transaction? Transaction { get; set; }

    public virtual User? User { get; set; }
}

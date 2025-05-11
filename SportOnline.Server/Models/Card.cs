using System;
using System.Collections.Generic;

namespace SportOnline.Server.Models;

public partial class Card
{
    public long Id { get; set; }

    public string CardSerialNumber { get; set; } = null!;

    public bool IsActive { get; set; }

    public string? CardType { get; set; }

    public DateTime IssueDate { get; set; }

    public long? AthleteId { get; set; }

    public DateTime? DeactivationDate { get; set; }

    public long? UserId { get; set; }

    public long? ComplexId { get; set; }

    public long? ClientId { get; set; }

    public long? TransactionId { get; set; }

    public virtual Athlete? Athlete { get; set; }

    public virtual Transaction? Transaction { get; set; }

    public virtual User? User { get; set; }
}

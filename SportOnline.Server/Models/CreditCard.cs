using System;
using System.Collections.Generic;

namespace SportOnline.Server.Models;

public partial class CreditCard
{
    public long Id { get; set; }

    public long? CreditId { get; set; }

    public string? CardNumber { get; set; }

    public string? CardSerialNumber { get; set; }

    public DateTime? IssuDate { get; set; }

    public bool IsActive { get; set; }

    public bool IsPrinted { get; set; }

    public long? MemberId { get; set; }

    public long? OrganizationAssetId { get; set; }

    public string? Description { get; set; }

    public long? ClientId { get; set; }

    public long? ComplexId { get; set; }

    public DateTime? ExpierationDate { get; set; }

    public DateTime? DeactivationDate { get; set; }

    public string? CardIdentifier { get; set; }

    public string? MobileNumber { get; set; }

    public bool? UsedCreditCard { get; set; }

    public virtual ICollection<CreditChargeConfirmation> CreditChargeConfirmations { get; set; } = new List<CreditChargeConfirmation>();

    public virtual CardMember? Member { get; set; }
}

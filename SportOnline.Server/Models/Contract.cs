using System;
using System.Collections.Generic;

namespace SportOnline.Server.Models;

public partial class Contract
{
    public long Id { get; set; }

    public long AssetId { get; set; }

    public DateTime? StartDate { get; set; }

    public DateTime? ExpireDate { get; set; }

    public double? Rent { get; set; }

    public string NationalCode { get; set; } = null!;

    public string LastName { get; set; } = null!;

    public string FirstName { get; set; } = null!;

    public string? MailAddress { get; set; }

    public string? Address { get; set; }

    public string? CellPhone { get; set; }

    public string? Phone { get; set; }

    public double? Discount { get; set; }

    public long? NumberOfDay { get; set; }

    public DateTime? BirthDayDate { get; set; }

    public string? FatherName { get; set; }

    public string? InvoiceNumber { get; set; }

    public virtual Asset Asset { get; set; } = null!;
}

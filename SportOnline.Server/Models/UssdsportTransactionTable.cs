using System;
using System.Collections.Generic;

namespace SportOnline.Server.Models;

public partial class UssdsportTransactionTable
{
    public int Id { get; set; }

    public string ServiceType { get; set; } = null!;

    public string? InvoiceNumber { get; set; }

    public string? TrackingCode { get; set; }

    public int? TotalPrice { get; set; }

    public string? Amount { get; set; }

    public DateTime Date { get; set; }

    public int? PeopleCount { get; set; }

    public int? Gender { get; set; }

    public string? ComplexTitle { get; set; }

    public string? Field { get; set; }

    public bool? Reserve { get; set; }

    public bool? Confirm { get; set; }

    public bool? Status { get; set; }

    public bool? FinalStatus { get; set; }

    public string Phone { get; set; } = null!;

    public string? ComplexTitleCode { get; set; }
}

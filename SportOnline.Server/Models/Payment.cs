using System;
using System.Collections.Generic;

namespace SportOnline.Server.Models;

public partial class Payment
{
    public long Id { get; set; }

    public long TransactionId { get; set; }

    public double PayAmount { get; set; }

    public long PaymentTypeId { get; set; }

    public string? IssueTracking { get; set; }

    public DateTime PaymentDate { get; set; }

    public long? ComplexId { get; set; }

    public long? ClientId { get; set; }

    public virtual PaymentType PaymentType { get; set; } = null!;

    public virtual Transaction Transaction { get; set; } = null!;
}

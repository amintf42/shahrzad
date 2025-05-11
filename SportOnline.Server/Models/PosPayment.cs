using System;
using System.Collections.Generic;

namespace SportOnline.Server.Models;

public partial class PosPayment
{
    public long Id { get; set; }

    public long ComplexId { get; set; }

    public long UserId { get; set; }

    public long ClassId { get; set; }

    public long Amount { get; set; }

    public DateTime PayDate { get; set; }

    public long Status { get; set; }

    public string? Rrn { get; set; }

    public string? PosIp { get; set; }

    public long? TransactionId { get; set; }

    public string? CarId { get; set; }

    public string? PosSerialNumber { get; set; }
}

using System;
using System.Collections.Generic;

namespace SportOnline.Server.Models;

public partial class SportBankTransactionTable
{
    public long Id { get; set; }

    public string? TerminalNo { get; set; }

    public string? TransAmount { get; set; }

    public string? TransDate { get; set; }

    public string? Rrn { get; set; }

    public string? ReconcilDate { get; set; }

    public string? PayaTraceNo { get; set; }

    public int? OrderId { get; set; }
}

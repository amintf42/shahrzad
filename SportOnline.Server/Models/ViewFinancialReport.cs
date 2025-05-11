using System;
using System.Collections.Generic;

namespace SportOnline.Server.Models;

public partial class ViewFinancialReport
{
    public long Id { get; set; }

    public double TotalAmount { get; set; }

    public double DiscountAmount { get; set; }

    public long TransactionType { get; set; }

    public bool IsDefrayed { get; set; }

    public DateTime TransactionDate { get; set; }

    public long? ClientId { get; set; }

    public long? ComplexId { get; set; }

    public string Title { get; set; } = null!;

    public string ComplexTitle { get; set; } = null!;

    public double Cash { get; set; }

    public double Silver { get; set; }

    public double Gold { get; set; }

    public double Yarane { get; set; }

    public double PayAmount { get; set; }
}

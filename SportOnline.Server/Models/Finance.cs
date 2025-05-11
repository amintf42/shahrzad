using System;
using System.Collections.Generic;

namespace SportOnline.Server.Models;

public partial class Finance
{
    public long Id { get; set; }

    public long ComplexId { get; set; }

    public long ComplexCode { get; set; }

    public long Year { get; set; }

    public long Month { get; set; }

    public decimal Amount { get; set; }

    public string SubjectCode { get; set; } = null!;

    public DateTime? DocumentDate { get; set; }

    public string? DocumentNumber { get; set; }

    public DateTime CreateDate { get; set; }

    public virtual Complex Complex { get; set; } = null!;

    public virtual EnumerableValue MonthNavigation { get; set; } = null!;
}

using System;
using System.Collections.Generic;

namespace SportOnline.Server.Models;

public partial class ViewComplexGeneralReport
{
    public long Id { get; set; }

    public string CodePrefix { get; set; } = null!;

    public string Title { get; set; } = null!;

    public string? Phone { get; set; }

    public long Region { get; set; }

    public long Area { get; set; }

    public string? District { get; set; }

    public string? Ip { get; set; }

    public long? ComplexManagerId { get; set; }

    public string? NationalId { get; set; }

    public string? FullName { get; set; }

    public long? FinancialManagerId { get; set; }

    public string? FinancialManagerNationalId { get; set; }

    public string? FinancialManagerFullname { get; set; }

    public long? PrimaryBeforeDayCount { get; set; }

    public long? PrimaryAfterDayCount { get; set; }

    public long? MidTermBeforeDayCount { get; set; }

    public long? MidTermAfterDayCount { get; set; }

    public long? TicketSaleTime { get; set; }

    public string? PostalCode { get; set; }

    public long? Dependency { get; set; }

    public string? DependencyTitle { get; set; }

    public long? Usage { get; set; }

    public string? UsageTitle { get; set; }

    public long? ComplexType { get; set; }

    public string? ComplexTypeTitle { get; set; }

    public long? Activity { get; set; }

    public string? ActivityTitle { get; set; }

    public long? Gender { get; set; }

    public string? GenderTitle { get; set; }

    public DateTime? LastConnectionDate { get; set; }

    public string? Address { get; set; }
}

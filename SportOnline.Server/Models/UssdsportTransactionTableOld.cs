using System;
using System.Collections.Generic;

namespace SportOnline.Server.Models;

public partial class UssdsportTransactionTableOld
{
    public long Id { get; set; }

    public string TerminalNumber { get; set; } = null!;

    public string? RrnFromPsp { get; set; }

    public string? AdrianTrackingCod { get; set; }

    public string? مبلغکل { get; set; }

    public int? مبلغبهازایهرنفر { get; set; }

    public DateTime تاریختراکنش { get; set; }

    public int? تعدادافراد { get; set; }

    public int? جنسیت { get; set; }

    public string? ناممجموعهورزشی { get; set; }

    public string? رشتهورزشی { get; set; }

    public bool? وضعیترزرو { get; set; }

    public bool? وضعیتکانفرم { get; set; }

    public bool? وضعیتکلی { get; set; }

    public bool? وضعیتپرداخت { get; set; }

    public int PajalId { get; set; }

    public string شمارهتلفنخریدار { get; set; } = null!;
}

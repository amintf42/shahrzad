using System;
using System.Collections.Generic;

namespace SportOnline.Server.Models;

public partial class SportBankTransactionTableOld
{
    public long Id { get; set; }

    public string شمارهترمینال { get; set; } = null!;

    public string? مبلغ { get; set; }

    public string? شمارهمرجعبانک { get; set; }

    public string? شناسهواریزهرمجموعه { get; set; }

    public int? PajalId { get; set; }
}

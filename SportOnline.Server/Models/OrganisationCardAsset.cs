using System;
using System.Collections.Generic;

namespace SportOnline.Server.Models;

public partial class OrganisationCardAsset
{
    public long Id { get; set; }

    public long OrganisationId { get; set; }

    public string Title { get; set; } = null!;

    public double ContractAmount { get; set; }

    public DateTime StartDate { get; set; }

    public DateTime ExpireDate { get; set; }

    public bool IsActive { get; set; }

    public long MaxTrainingPersentage { get; set; }

    public long MaxEntertainmentPersentage { get; set; }

    public virtual Organization Organisation { get; set; } = null!;
}

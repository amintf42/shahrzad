using System;
using System.Collections.Generic;

namespace SportOnline.Server.Models;

public partial class Organization
{
    public long Id { get; set; }

    public string Code { get; set; } = null!;

    public string Title { get; set; } = null!;

    public string? Phone { get; set; }

    public string? Fax { get; set; }

    public string? Address { get; set; }

    public string? Description { get; set; }

    public long? Region { get; set; }

    public long? OrganizationTypeId { get; set; }

    public virtual ICollection<Credit> Credits { get; set; } = new List<Credit>();

    public virtual ICollection<OrganisationCardAsset> OrganisationCardAssets { get; set; } = new List<OrganisationCardAsset>();

    public virtual ICollection<OrganizationDiscount> OrganizationDiscounts { get; set; } = new List<OrganizationDiscount>();

    public virtual OrganizationType? OrganizationType { get; set; }

    public virtual Parish? RegionNavigation { get; set; }
}

using System;
using System.Collections.Generic;

namespace SportOnline.Server.Models;

public partial class Person
{
    public long Id { get; set; }

    public string NationalCode { get; set; } = null!;

    public string MobilePhone { get; set; } = null!;

    public DateTime BirthDate { get; set; }

    public long Type { get; set; }

    public bool? IsPlayer { get; set; }

    public long Gender { get; set; }

    public long? AreaId { get; set; }

    public string FirstName { get; set; } = null!;

    public string LastName { get; set; } = null!;

    public virtual Area? Area { get; set; }

    public virtual ICollection<CoachCompetition> CoachCompetitions { get; set; } = new List<CoachCompetition>();

    public virtual EnumerableValue GenderNavigation { get; set; } = null!;

    public virtual ICollection<Manager> Managers { get; set; } = new List<Manager>();

    public virtual ICollection<Medicine> Medicines { get; set; } = new List<Medicine>();

    public virtual ICollection<PersonAttachment> PersonAttachments { get; set; } = new List<PersonAttachment>();

    public virtual ICollection<Player> Players { get; set; } = new List<Player>();

    public virtual ICollection<Referee> Referees { get; set; } = new List<Referee>();

    public virtual EnumerableValue TypeNavigation { get; set; } = null!;
}

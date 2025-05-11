using System;
using System.Collections.Generic;

namespace SportOnline.Server.Models;

public partial class Attachment
{
    public long Id { get; set; }

    public string FileName { get; set; } = null!;

    public byte[]? FileBytes { get; set; }

    public virtual ICollection<Athlete> Athletes { get; set; } = new List<Athlete>();

    public virtual ICollection<CoachAttachment> CoachAttachments { get; set; } = new List<CoachAttachment>();

    public virtual ICollection<MartyrsAttachment> MartyrsAttachments { get; set; } = new List<MartyrsAttachment>();

    public virtual ICollection<PersonAttachment> PersonAttachments { get; set; } = new List<PersonAttachment>();

    public virtual ICollection<User> Users { get; set; } = new List<User>();
}

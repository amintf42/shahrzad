using System;
using System.Collections.Generic;

namespace SportOnline.Server.Models;

public partial class CoachAttachment
{
    public long Id { get; set; }

    public long AttachmentType { get; set; }

    public DateTime UploadDate { get; set; }

    public long CoachInfoId { get; set; }

    public long AttachmentId { get; set; }

    public virtual Attachment Attachment { get; set; } = null!;

    public virtual CoachInformation CoachInfo { get; set; } = null!;
}

using System;
using System.Collections.Generic;

namespace SportOnline.Server.Models;

public partial class MartyrsAttachment
{
    public long Id { get; set; }

    public long AttachmentType { get; set; }

    public DateTime UploadDate { get; set; }

    public long MartyrsInfo { get; set; }

    public long AttachmentId { get; set; }

    public virtual Attachment Attachment { get; set; } = null!;

    public virtual MartyrsInformation MartyrsInfoNavigation { get; set; } = null!;
}

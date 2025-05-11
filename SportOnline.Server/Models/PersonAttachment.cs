using System;
using System.Collections.Generic;

namespace SportOnline.Server.Models;

public partial class PersonAttachment
{
    public long Id { get; set; }

    public long AttachmentTypeId { get; set; }

    public DateTime UploadDate { get; set; }

    public long PersonId { get; set; }

    public long AttachmentId { get; set; }

    public virtual Attachment Attachment { get; set; } = null!;

    public virtual EnumerableValue AttachmentType { get; set; } = null!;

    public virtual Person Person { get; set; } = null!;
}

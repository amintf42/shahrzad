using System;
using System.Collections.Generic;

namespace SportOnline.Server.Models;

public partial class DraftClass
{
    public long Id { get; set; }

    public string Title { get; set; } = null!;

    public DateTime StartDate { get; set; }

    public DateTime FinishDate { get; set; }

    public double Price { get; set; }

    public long Capacity { get; set; }

    public TimeOnly StartTime { get; set; }

    public long CourseId { get; set; }

    public long SchaduleId { get; set; }

    public long? CoachId { get; set; }

    public long SessionCount { get; set; }

    public long ClassTypeId { get; set; }

    public long ClassDurationId { get; set; }

    public string Days { get; set; } = null!;

    public long? RemainingCapacity { get; set; }

    public TimeOnly? UsageDuration { get; set; }

    public bool IsActive { get; set; }

    public long? Limitation { get; set; }

    public long? PredictableCapacity { get; set; }

    public long? CartableId { get; set; }

    public long? DraftTarrifId { get; set; }

    public long? StatusId { get; set; }

    public virtual CartableStatus? Cartable { get; set; }

    public virtual ClassDuration ClassDuration { get; set; } = null!;

    public virtual EnumerableValue ClassType { get; set; } = null!;

    public virtual Coach? Coach { get; set; }

    public virtual Course Course { get; set; } = null!;

    public virtual DraftClassTariff? DraftTarrif { get; set; }

    public virtual EnumerableValue? LimitationNavigation { get; set; }

    public virtual DraftSchadule Schadule { get; set; } = null!;
}

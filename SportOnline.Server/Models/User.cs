using System;
using System.Collections.Generic;

namespace SportOnline.Server.Models;

public partial class User
{
    public long Id { get; set; }

    public string Username { get; set; } = null!;

    public string? FirstName { get; set; }

    public string? LastName { get; set; }

    public string Fullname { get; set; } = null!;

    public string? PersonnelCode { get; set; }

    public string? NationalId { get; set; }

    public string? Password { get; set; }

    public string? Description { get; set; }

    public string? MailAddress { get; set; }

    public string? CellPhone { get; set; }

    public long? PhotoId { get; set; }

    public virtual ICollection<AthleteClass> AthleteClasses { get; set; } = new List<AthleteClass>();

    public virtual BoxOffice? BoxOffice { get; set; }

    public virtual ICollection<Card> Cards { get; set; } = new List<Card>();

    public virtual ICollection<CartablCoachingStatus> CartablCoachingStatuses { get; set; } = new List<CartablCoachingStatus>();

    public virtual ICollection<CartableStatus> CartableStatuses { get; set; } = new List<CartableStatus>();

    public virtual ICollection<CoachWorkflow> CoachWorkflows { get; set; } = new List<CoachWorkflow>();

    public virtual ICollection<Complex> ComplexComplexManagers { get; set; } = new List<Complex>();

    public virtual ICollection<Complex> ComplexFinancialManagers { get; set; } = new List<Complex>();

    public virtual ICollection<ComplexFinancialManager> ComplexFinancialManagersNavigation { get; set; } = new List<ComplexFinancialManager>();

    public virtual ICollection<CreditChargeConfirmation> CreditChargeConfirmations { get; set; } = new List<CreditChargeConfirmation>();

    public virtual ICollection<MartyrsStatus> MartyrsStatuses { get; set; } = new List<MartyrsStatus>();

    public virtual ICollection<Medicine> Medicines { get; set; } = new List<Medicine>();

    public virtual ICollection<Message> Messages { get; set; } = new List<Message>();

    public virtual ICollection<ModificationLog> ModificationLogs { get; set; } = new List<ModificationLog>();

    public virtual Attachment? Photo { get; set; }

    public virtual ICollection<PlaceRental> PlaceRentals { get; set; } = new List<PlaceRental>();

    public virtual ICollection<Referee> Referees { get; set; } = new List<Referee>();
}

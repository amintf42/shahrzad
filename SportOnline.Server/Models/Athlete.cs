using System;
using System.Collections.Generic;

namespace SportOnline.Server.Models;

public partial class Athlete
{
    public long Id { get; set; }

    public DateTime RegisterDate { get; set; }

    public string NationalCode { get; set; } = null!;

    public string LastName { get; set; } = null!;

    public string FirstName { get; set; } = null!;

    public string? MailAddress { get; set; }

    public string? Address { get; set; }

    public string? CellPhone { get; set; }

    public string? Phone { get; set; }

    public long Gender { get; set; }

    public DateTime? BirthDay { get; set; }

    public long? ImageId { get; set; }

    public long? ComplexId { get; set; }

    public long? ClientId { get; set; }

    public bool IsInBlackList { get; set; }

    public string? BlackListDescription { get; set; }

    public long? BlackListAttachmentId { get; set; }

    public bool IsNational { get; set; }

    public bool Insurance { get; set; }

    public bool Vaccine { get; set; }

    public string? VaccineCode { get; set; }

    public string? InsuranceCode { get; set; }

    public virtual ICollection<AthleteClass> AthleteClasses { get; set; } = new List<AthleteClass>();

    public virtual ICollection<Attendance> Attendances { get; set; } = new List<Attendance>();

    public virtual Attachment? BlackListAttachment { get; set; }

    public virtual ICollection<Card> Cards { get; set; } = new List<Card>();

    public virtual ICollection<ClassReservation> ClassReservations { get; set; } = new List<ClassReservation>();

    public virtual EnumerableValue GenderNavigation { get; set; } = null!;

    public virtual ICollection<PlaceRental> PlaceRentals { get; set; } = new List<PlaceRental>();
}

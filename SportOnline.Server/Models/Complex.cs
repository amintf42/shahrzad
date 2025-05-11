using System;
using System.Collections.Generic;

namespace SportOnline.Server.Models;

public partial class Complex
{
    public long Id { get; set; }

    public string CodePrefix { get; set; } = null!;

    public string Code { get; set; } = null!;

    public string Title { get; set; } = null!;

    public string? Phone { get; set; }

    public string? Fax { get; set; }

    public string? Address { get; set; }

    public long? ParishId { get; set; }

    public string? Ip { get; set; }

    public long? ComplexManagerId { get; set; }

    public long? FinancialManagerId { get; set; }

    public long? PrimaryBeforeDayCount { get; set; }

    public long? PrimaryAfterDayCount { get; set; }

    public long? MidTermBeforeDayCount { get; set; }

    public long? MidTermAfterDayCount { get; set; }

    public long? TicketSaleTime { get; set; }

    public string? PostalCode { get; set; }

    public string? EmailAddress { get; set; }

    public long? Dependency { get; set; }

    public long? Usage { get; set; }

    public long? ComplexType { get; set; }

    public long? Activity { get; set; }

    public long? Gender { get; set; }

    public string? Location { get; set; }

    public bool? Outsourcing { get; set; }

    public DateTime? LastConnectionDate { get; set; }

    public string? TransmissionKey { get; set; }

    public bool SaleService { get; set; }

    public string? AccountNumber { get; set; }

    public virtual EnumerableValue? ActivityNavigation { get; set; }

    public virtual ICollection<Asset> Assets { get; set; } = new List<Asset>();

    public virtual ICollection<BoxOffice> BoxOffices { get; set; } = new List<BoxOffice>();

    public virtual ICollection<ClassReservation> ClassReservations { get; set; } = new List<ClassReservation>();

    public virtual ICollection<CoachComplex> CoachComplexes { get; set; } = new List<CoachComplex>();

    public virtual ICollection<CoachCourse> CoachCourses { get; set; } = new List<CoachCourse>();

    public virtual ICollection<ComplexDiscount> ComplexDiscounts { get; set; } = new List<ComplexDiscount>();

    public virtual ICollection<ComplexFinancialManager> ComplexFinancialManagers { get; set; } = new List<ComplexFinancialManager>();

    public virtual User? ComplexManager { get; set; }

    public virtual ICollection<ComplexSuspension> ComplexSuspensions { get; set; } = new List<ComplexSuspension>();

    public virtual EnumerableValue? ComplexTypeNavigation { get; set; }

    public virtual EnumerableValue? DependencyNavigation { get; set; }

    public virtual ICollection<ElectronicPaymentLog> ElectronicPaymentLogs { get; set; } = new List<ElectronicPaymentLog>();

    public virtual ICollection<ElectronicPayment> ElectronicPayments { get; set; } = new List<ElectronicPayment>();

    public virtual ICollection<Finance> Finances { get; set; } = new List<Finance>();

    public virtual User? FinancialManager { get; set; }

    public virtual EnumerableValue? GenderNavigation { get; set; }

    public virtual ICollection<MartyrsInformation> MartyrsInformations { get; set; } = new List<MartyrsInformation>();

    public virtual Parish? Parish { get; set; }

    public virtual ICollection<Place> Places { get; set; } = new List<Place>();

    public virtual ICollection<Service> Services { get; set; } = new List<Service>();

    public virtual ICollection<TicketReservation> TicketReservations { get; set; } = new List<TicketReservation>();

    public virtual ICollection<Ticket> Tickets { get; set; } = new List<Ticket>();

    public virtual EnumerableValue? UsageNavigation { get; set; }

    public virtual ICollection<WalletPaymentLog> WalletPaymentLogs { get; set; } = new List<WalletPaymentLog>();

    public virtual ICollection<WalletPayment> WalletPayments { get; set; } = new List<WalletPayment>();

    public virtual ICollection<WorkingHour> WorkingHours { get; set; } = new List<WorkingHour>();
}

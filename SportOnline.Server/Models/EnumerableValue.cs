using System;
using System.Collections.Generic;

namespace SportOnline.Server.Models;

public partial class EnumerableValue
{
    public long Id { get; set; }

    public string Value { get; set; } = null!;

    public string Title { get; set; } = null!;

    public long EnumerableId { get; set; }

    public long? ParentId { get; set; }

    public string? Description { get; set; }

    public string? UserField01 { get; set; }

    public string? UserField02 { get; set; }

    public string? UserField03 { get; set; }

    public bool IsSystemic { get; set; }

    public bool IsActive { get; set; }

    public virtual ICollection<Asset> Assets { get; set; } = new List<Asset>();

    public virtual ICollection<Athlete> Athletes { get; set; } = new List<Athlete>();

    public virtual ICollection<CartablCoachingStatus> CartablCoachingStatuses { get; set; } = new List<CartablCoachingStatus>();

    public virtual ICollection<CartableStatus> CartableStatuses { get; set; } = new List<CartableStatus>();

    public virtual ICollection<Class> ClassClassTypes { get; set; } = new List<Class>();

    public virtual ICollection<Class> ClassLimitationNavigations { get; set; } = new List<Class>();

    public virtual ICollection<ClassReservation> ClassReservations { get; set; } = new List<ClassReservation>();

    public virtual ICollection<CoachAccount> CoachAccounts { get; set; } = new List<CoachAccount>();

    public virtual ICollection<CoachCompetition> CoachCompetitions { get; set; } = new List<CoachCompetition>();

    public virtual ICollection<CoachCourse> CoachCourses { get; set; } = new List<CoachCourse>();

    public virtual ICollection<CoachInformation> CoachInformationGenderNavigations { get; set; } = new List<CoachInformation>();

    public virtual ICollection<CoachInformation> CoachInformationMaritalStateNavigations { get; set; } = new List<CoachInformation>();

    public virtual ICollection<CoachInformation> CoachInformationMilitaryStatusNavigations { get; set; } = new List<CoachInformation>();

    public virtual ICollection<CoachInformation> CoachInformationReligionNavigations { get; set; } = new List<CoachInformation>();

    public virtual ICollection<CoachInformation> CoachInformationStatusNavigations { get; set; } = new List<CoachInformation>();

    public virtual ICollection<CoachTariffDetail> CoachTariffDetails { get; set; } = new List<CoachTariffDetail>();

    public virtual ICollection<CoachWorkflow> CoachWorkflows { get; set; } = new List<CoachWorkflow>();

    public virtual ICollection<CoachingCertificate> CoachingCertificates { get; set; } = new List<CoachingCertificate>();

    public virtual ICollection<Complex> ComplexActivityNavigations { get; set; } = new List<Complex>();

    public virtual ICollection<Complex> ComplexComplexTypeNavigations { get; set; } = new List<Complex>();

    public virtual ICollection<Complex> ComplexDependencyNavigations { get; set; } = new List<Complex>();

    public virtual ICollection<Complex> ComplexGenderNavigations { get; set; } = new List<Complex>();

    public virtual ICollection<Complex> ComplexUsageNavigations { get; set; } = new List<Complex>();

    public virtual ICollection<Course> CourseCourseLevelNavigations { get; set; } = new List<Course>();

    public virtual ICollection<Course> CourseGenderNavigations { get; set; } = new List<Course>();

    public virtual ICollection<Course> CourseTypeNavigations { get; set; } = new List<Course>();

    public virtual ICollection<CreditCharge> CreditChargeChargeTypes { get; set; } = new List<CreditCharge>();

    public virtual ICollection<CreditCharge> CreditChargeUsageNavigations { get; set; } = new List<CreditCharge>();

    public virtual ICollection<DiscountType> DiscountTypeCourseTypes { get; set; } = new List<DiscountType>();

    public virtual ICollection<DiscountType> DiscountTypeDiscountGroups { get; set; } = new List<DiscountType>();

    public virtual ICollection<DraftClass> DraftClassClassTypes { get; set; } = new List<DraftClass>();

    public virtual ICollection<DraftClass> DraftClassLimitationNavigations { get; set; } = new List<DraftClass>();

    public virtual ICollection<DraftClassTariff> DraftClassTariffs { get; set; } = new List<DraftClassTariff>();

    public virtual ICollection<DraftSchadule> DraftSchaduleMonthNavigations { get; set; } = new List<DraftSchadule>();

    public virtual ICollection<DraftSchadule> DraftSchaduleStatusNavigations { get; set; } = new List<DraftSchadule>();

    public virtual ICollection<ElectronicPaymentLog> ElectronicPaymentLogs { get; set; } = new List<ElectronicPaymentLog>();

    public virtual ICollection<ElectronicPayment> ElectronicPayments { get; set; } = new List<ElectronicPayment>();

    public virtual Enumerable Enumerable { get; set; } = null!;

    public virtual ICollection<FieldInformation> FieldInformationCompetitionTypeNavigations { get; set; } = new List<FieldInformation>();

    public virtual ICollection<FieldInformation> FieldInformationGenderNavigations { get; set; } = new List<FieldInformation>();

    public virtual ICollection<Field> Fields { get; set; } = new List<Field>();

    public virtual ICollection<Finance> Finances { get; set; } = new List<Finance>();

    public virtual ICollection<EnumerableValue> InverseParent { get; set; } = new List<EnumerableValue>();

    public virtual ICollection<MartyrsInformation> MartyrsInformationGenderNavigations { get; set; } = new List<MartyrsInformation>();

    public virtual ICollection<MartyrsInformation> MartyrsInformationMaritalStateNavigations { get; set; } = new List<MartyrsInformation>();

    public virtual ICollection<MartyrsInformation> MartyrsInformationMilitaryStateNavigations { get; set; } = new List<MartyrsInformation>();

    public virtual ICollection<MartyrsInformation> MartyrsInformationReligionNavigations { get; set; } = new List<MartyrsInformation>();

    public virtual ICollection<MartyrsInformation> MartyrsInformationStatusNavigations { get; set; } = new List<MartyrsInformation>();

    public virtual ICollection<MartyrsInformation> MartyrsInformationTypeOfServiceNavigations { get; set; } = new List<MartyrsInformation>();

    public virtual ICollection<MartyrsStatus> MartyrsStatuses { get; set; } = new List<MartyrsStatus>();

    public virtual ICollection<Match> Matches { get; set; } = new List<Match>();

    public virtual ICollection<Medicine> Medicines { get; set; } = new List<Medicine>();

    public virtual EnumerableValue? Parent { get; set; }

    public virtual ICollection<PersonAttachment> PersonAttachments { get; set; } = new List<PersonAttachment>();

    public virtual ICollection<Person> PersonGenderNavigations { get; set; } = new List<Person>();

    public virtual ICollection<Person> PersonTypeNavigations { get; set; } = new List<Person>();

    public virtual ICollection<Place> Places { get; set; } = new List<Place>();

    public virtual ICollection<Referee> Referees { get; set; } = new List<Referee>();

    public virtual ICollection<Schadule> Schadules { get; set; } = new List<Schadule>();

    public virtual ICollection<Team> TeamStatusNavigations { get; set; } = new List<Team>();

    public virtual ICollection<Team> TeamTeamLevelNavigations { get; set; } = new List<Team>();

    public virtual ICollection<TicketReservation> TicketReservations { get; set; } = new List<TicketReservation>();

    public virtual ICollection<TournamentDetail> TournamentDetails { get; set; } = new List<TournamentDetail>();

    public virtual ICollection<Transaction> Transactions { get; set; } = new List<Transaction>();

    public virtual ICollection<WalletPaymentLog> WalletPaymentLogs { get; set; } = new List<WalletPaymentLog>();

    public virtual ICollection<WalletPayment> WalletPayments { get; set; } = new List<WalletPayment>();

    public virtual ICollection<WorkingHour> WorkingHours { get; set; } = new List<WorkingHour>();
}

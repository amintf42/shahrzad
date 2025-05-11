using System;
using System.Collections.Generic;
using Microsoft.EntityFrameworkCore;

namespace SportOnline.Server.Models;

public partial class SportTotalContext : DbContext
{
    public SportTotalContext()
    {
    }

    public SportTotalContext(DbContextOptions<SportTotalContext> options)
        : base(options)
    {
    }

    public virtual DbSet<AgeGroup> AgeGroups { get; set; }

    public virtual DbSet<ApplicationSetting> ApplicationSettings { get; set; }

    public virtual DbSet<Area> Areas { get; set; }

    public virtual DbSet<Asset> Assets { get; set; }

    public virtual DbSet<Athlete> Athletes { get; set; }

    public virtual DbSet<AthleteClass> AthleteClasses { get; set; }

    public virtual DbSet<Attachment> Attachments { get; set; }

    public virtual DbSet<Attendance> Attendances { get; set; }

    public virtual DbSet<BoxOffice> BoxOffices { get; set; }

    public virtual DbSet<Card> Cards { get; set; }

    public virtual DbSet<CardIdentifier> CardIdentifiers { get; set; }

    public virtual DbSet<CardMember> CardMembers { get; set; }

    public virtual DbSet<CardMemberVerifier> CardMemberVerifiers { get; set; }

    public virtual DbSet<CardTariff> CardTariffs { get; set; }

    public virtual DbSet<CardType> CardTypes { get; set; }

    public virtual DbSet<CartablCoachingStatus> CartablCoachingStatuses { get; set; }

    public virtual DbSet<CartableStatus> CartableStatuses { get; set; }

    public virtual DbSet<City> Cities { get; set; }

    public virtual DbSet<Class> Classes { get; set; }

    public virtual DbSet<ClassDuration> ClassDurations { get; set; }

    public virtual DbSet<ClassReservation> ClassReservations { get; set; }

    public virtual DbSet<ClassTariff> ClassTariffs { get; set; }

    public virtual DbSet<Coach> Coaches { get; set; }

    public virtual DbSet<CoachAcademic> CoachAcademics { get; set; }

    public virtual DbSet<CoachAccount> CoachAccounts { get; set; }

    public virtual DbSet<CoachAttachment> CoachAttachments { get; set; }

    public virtual DbSet<CoachCompetition> CoachCompetitions { get; set; }

    public virtual DbSet<CoachComplex> CoachComplexes { get; set; }

    public virtual DbSet<CoachCourse> CoachCourses { get; set; }

    public virtual DbSet<CoachField> CoachFields { get; set; }

    public virtual DbSet<CoachInformation> CoachInformations { get; set; }

    public virtual DbSet<CoachIntroduce> CoachIntroduces { get; set; }

    public virtual DbSet<CoachNoneOrganization> CoachNoneOrganizations { get; set; }

    public virtual DbSet<CoachOrganization> CoachOrganizations { get; set; }

    public virtual DbSet<CoachSpouse> CoachSpouses { get; set; }

    public virtual DbSet<CoachTariff> CoachTariffs { get; set; }

    public virtual DbSet<CoachTariffDetail> CoachTariffDetails { get; set; }

    public virtual DbSet<CoachWorkflow> CoachWorkflows { get; set; }

    public virtual DbSet<CoachingCertificate> CoachingCertificates { get; set; }

    public virtual DbSet<Complex> Complexes { get; set; }

    public virtual DbSet<ComplexDiscount> ComplexDiscounts { get; set; }

    public virtual DbSet<ComplexFinancialManager> ComplexFinancialManagers { get; set; }

    public virtual DbSet<ComplexSuspension> ComplexSuspensions { get; set; }

    public virtual DbSet<Contract> Contracts { get; set; }

    public virtual DbSet<Course> Courses { get; set; }

    public virtual DbSet<Credit> Credits { get; set; }

    public virtual DbSet<CreditCard> CreditCards { get; set; }

    public virtual DbSet<CreditCharge> CreditCharges { get; set; }

    public virtual DbSet<CreditChargeConfirmation> CreditChargeConfirmations { get; set; }

    public virtual DbSet<Discount> Discounts { get; set; }

    public virtual DbSet<DiscountType> DiscountTypes { get; set; }

    public virtual DbSet<District> Districts { get; set; }

    public virtual DbSet<DraftClass> DraftClasses { get; set; }

    public virtual DbSet<DraftClassTariff> DraftClassTariffs { get; set; }

    public virtual DbSet<DraftSchadule> DraftSchadules { get; set; }

    public virtual DbSet<DraftSession> DraftSessions { get; set; }

    public virtual DbSet<ElectronicPayment> ElectronicPayments { get; set; }

    public virtual DbSet<ElectronicPaymentLog> ElectronicPaymentLogs { get; set; }

    public virtual DbSet<Enumerable> Enumerables { get; set; }

    public virtual DbSet<EnumerableValue> EnumerableValues { get; set; }

    public virtual DbSet<ExceptionLog> ExceptionLogs { get; set; }

    public virtual DbSet<Field> Fields { get; set; }

    public virtual DbSet<FieldCompetition> FieldCompetitions { get; set; }

    public virtual DbSet<FieldInformation> FieldInformations { get; set; }

    public virtual DbSet<FieldTendency> FieldTendencies { get; set; }

    public virtual DbSet<Finance> Finances { get; set; }

    public virtual DbSet<GiveBackMoney> GiveBackMoneys { get; set; }

    public virtual DbSet<Inventory> Inventories { get; set; }

    public virtual DbSet<Manager> Managers { get; set; }

    public virtual DbSet<MartyrsAttachment> MartyrsAttachments { get; set; }

    public virtual DbSet<MartyrsDiscount> MartyrsDiscounts { get; set; }

    public virtual DbSet<MartyrsInformation> MartyrsInformations { get; set; }

    public virtual DbSet<MartyrsStatus> MartyrsStatuses { get; set; }

    public virtual DbSet<Match> Matches { get; set; }

    public virtual DbSet<MatchTeamScore> MatchTeamScores { get; set; }

    public virtual DbSet<Medicine> Medicines { get; set; }

    public virtual DbSet<Message> Messages { get; set; }

    public virtual DbSet<ModificationLog> ModificationLogs { get; set; }

    public virtual DbSet<OrganisationCardAsset> OrganisationCardAssets { get; set; }

    public virtual DbSet<Organization> Organizations { get; set; }

    public virtual DbSet<OrganizationDiscount> OrganizationDiscounts { get; set; }

    public virtual DbSet<OrganizationType> OrganizationTypes { get; set; }

    public virtual DbSet<Parish> Parishes { get; set; }

    public virtual DbSet<Payment> Payments { get; set; }

    public virtual DbSet<PaymentType> PaymentTypes { get; set; }

    public virtual DbSet<Person> People { get; set; }

    public virtual DbSet<PersonAttachment> PersonAttachments { get; set; }

    public virtual DbSet<Place> Places { get; set; }

    public virtual DbSet<PlaceRental> PlaceRentals { get; set; }

    public virtual DbSet<PlaceReservation> PlaceReservations { get; set; }

    public virtual DbSet<PlaceTableTemp> PlaceTableTemps { get; set; }

    public virtual DbSet<PlaceTimeTable> PlaceTimeTables { get; set; }

    public virtual DbSet<Placetariff> Placetariffs { get; set; }

    public virtual DbSet<Player> Players { get; set; }

    public virtual DbSet<PlayerCompetition> PlayerCompetitions { get; set; }

    public virtual DbSet<PlayerTeam> PlayerTeams { get; set; }

    public virtual DbSet<PosPayment> PosPayments { get; set; }

    public virtual DbSet<PosPaymentLog> PosPaymentLogs { get; set; }

    public virtual DbSet<Referee> Referees { get; set; }

    public virtual DbSet<Region> Regions { get; set; }

    public virtual DbSet<ReservationLog> ReservationLogs { get; set; }

    public virtual DbSet<ReservationView> ReservationViews { get; set; }

    public virtual DbSet<RetiermentCard> RetiermentCards { get; set; }

    public virtual DbSet<Schadule> Schadules { get; set; }

    public virtual DbSet<Service> Services { get; set; }

    public virtual DbSet<ServiceCallLog> ServiceCallLogs { get; set; }

    public virtual DbSet<ServiceEntityLog> ServiceEntityLogs { get; set; }

    public virtual DbSet<Session> Sessions { get; set; }

    public virtual DbSet<SiteMap> SiteMaps { get; set; }

    public virtual DbSet<SmsHistory> SmsHistories { get; set; }

    public virtual DbSet<SportBankTransaction> SportBankTransactions { get; set; }

    public virtual DbSet<SportBankTransactionTable> SportBankTransactionTables { get; set; }

    public virtual DbSet<SportBankTransactionTableOld> SportBankTransactionTableOlds { get; set; }

    public virtual DbSet<Store> Stores { get; set; }

    public virtual DbSet<Team> Teams { get; set; }

    public virtual DbSet<Ticket> Tickets { get; set; }

    public virtual DbSet<TicketReservation> TicketReservations { get; set; }

    public virtual DbSet<Tournament> Tournaments { get; set; }

    public virtual DbSet<TournamentDetail> TournamentDetails { get; set; }

    public virtual DbSet<TournamentTeam> TournamentTeams { get; set; }

    public virtual DbSet<Transaction> Transactions { get; set; }

    public virtual DbSet<User> Users { get; set; }

    public virtual DbSet<UserFieldDefinition> UserFieldDefinitions { get; set; }

    public virtual DbSet<UssdsportTransaction> UssdsportTransactions { get; set; }

    public virtual DbSet<UssdsportTransactionTable> UssdsportTransactionTables { get; set; }

    public virtual DbSet<UssdsportTransactionTableOld> UssdsportTransactionTableOlds { get; set; }

    public virtual DbSet<ViewComplexGeneralReport> ViewComplexGeneralReports { get; set; }

    public virtual DbSet<ViewFinancialReport> ViewFinancialReports { get; set; }

    public virtual DbSet<WalletPayment> WalletPayments { get; set; }

    public virtual DbSet<WalletPaymentLog> WalletPaymentLogs { get; set; }

    public virtual DbSet<WorkingHour> WorkingHours { get; set; }

    protected override void OnConfiguring(DbContextOptionsBuilder optionsBuilder)
    {
        IConfigurationRoot configuration = new ConfigurationBuilder()
                   .SetBasePath(AppDomain.CurrentDomain.BaseDirectory)
                   .AddJsonFile("appsettings.json")
                   .Build();
        optionsBuilder.UseSqlServer(configuration.GetConnectionString("SqlServerConnection"));
        // optionsBuilder.UseLazyLoadingProxies();
    }

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.Entity<AgeGroup>(entity =>
        {
            entity.ToTable("AgeGroup");

            entity.Property(e => e.Title).HasMaxLength(256);
        });

        modelBuilder.Entity<ApplicationSetting>(entity =>
        {
            entity.ToTable("ApplicationSetting");

            entity.HasIndex(e => e.FieldName, "UQ_ApplicationSettingFieldName").IsUnique();

            entity.Property(e => e.Caption).HasMaxLength(256);
            entity.Property(e => e.FieldName).HasMaxLength(256);
            entity.Property(e => e.InputControl).HasMaxLength(256);
        });

        modelBuilder.Entity<Area>(entity =>
        {
            entity.ToTable("Area");

            entity.Property(e => e.Title).HasMaxLength(256);

            entity.HasOne(d => d.District).WithMany(p => p.Areas)
                .HasForeignKey(d => d.DistrictId)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_Area_District");
        });

        modelBuilder.Entity<Asset>(entity =>
        {
            entity.HasKey(e => e.Id).HasName("PK_Facility");

            entity.ToTable("Asset");

            entity.Property(e => e.Accessories)
                .HasMaxLength(256)
                .IsFixedLength();
            entity.Property(e => e.Posission).HasMaxLength(256);
            entity.Property(e => e.Title).HasMaxLength(256);

            entity.HasOne(d => d.Complex).WithMany(p => p.Assets)
                .HasForeignKey(d => d.ComplexId)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_Asset_Complex");

            entity.HasOne(d => d.TypeNavigation).WithMany(p => p.Assets)
                .HasForeignKey(d => d.Type)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_Asset_EnumerableValue");
        });

        modelBuilder.Entity<Athlete>(entity =>
        {
            entity.ToTable("Athlete");

            entity.HasIndex(e => e.NationalCode, "UX_Athlete").IsUnique();

            entity.Property(e => e.BirthDay).HasColumnType("datetime");
            entity.Property(e => e.CellPhone).HasMaxLength(256);
            entity.Property(e => e.FirstName).HasMaxLength(256);
            entity.Property(e => e.InsuranceCode).HasMaxLength(256);
            entity.Property(e => e.LastName).HasMaxLength(256);
            entity.Property(e => e.MailAddress).HasMaxLength(256);
            entity.Property(e => e.NationalCode).HasMaxLength(256);
            entity.Property(e => e.Phone).HasMaxLength(256);
            entity.Property(e => e.RegisterDate).HasColumnType("datetime");
            entity.Property(e => e.VaccineCode).HasMaxLength(256);

            entity.HasOne(d => d.BlackListAttachment).WithMany(p => p.Athletes)
                .HasForeignKey(d => d.BlackListAttachmentId)
                .HasConstraintName("FK_Athlete_Attachment");

            entity.HasOne(d => d.GenderNavigation).WithMany(p => p.Athletes)
                .HasForeignKey(d => d.Gender)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_Athlete_EnumerableValue");
        });

        modelBuilder.Entity<AthleteClass>(entity =>
        {
            entity.ToTable("AthleteClass");

            entity.HasIndex(e => e.AthleteId, "IX_AthleteId");

            entity.HasIndex(e => e.ClassId, "IX_ClassId");

            entity.HasIndex(e => new { e.ClassId, e.IsNotInMidTerm }, "IX_ClassId_IsNotInMidTerm");

            entity.HasIndex(e => e.ComplexId, "IX_ComplexId");

            entity.HasIndex(e => e.IsNotInMidTerm, "IX_IsNotInMidTerm");

            entity.HasIndex(e => new { e.RegisterDate, e.ComplexId, e.ClientId }, "IX_RegisterDate_ComplexId_ClientId");

            entity.Property(e => e.CancelationDate).HasColumnType("datetime");
            entity.Property(e => e.RegisterDate).HasColumnType("datetime");

            entity.HasOne(d => d.Athlete).WithMany(p => p.AthleteClasses)
                .HasForeignKey(d => d.AthleteId)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_AthleteClass_Athlete");

            entity.HasOne(d => d.Class).WithMany(p => p.AthleteClasses)
                .HasForeignKey(d => d.ClassId)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_AthleteClass_Class");

            entity.HasOne(d => d.Transaction).WithMany(p => p.AthleteClasses)
                .HasForeignKey(d => d.TransactionId)
                .HasConstraintName("FK_AthleteClass_Transaction");

            entity.HasOne(d => d.User).WithMany(p => p.AthleteClasses)
                .HasForeignKey(d => d.UserId)
                .HasConstraintName("FK_AthleteClass_User");
        });

        modelBuilder.Entity<Attachment>(entity =>
        {
            entity.ToTable("Attachment");
        });

        modelBuilder.Entity<Attendance>(entity =>
        {
            entity.HasKey(e => e.Id).HasName("PK_Present");

            entity.ToTable("Attendance");

            entity.Property(e => e.EntranceTime).HasColumnType("datetime");

            entity.HasOne(d => d.Athlete).WithMany(p => p.Attendances)
                .HasForeignKey(d => d.AthleteId)
                .HasConstraintName("FK_Present_Athlete");

            entity.HasOne(d => d.Session).WithMany(p => p.Attendances)
                .HasForeignKey(d => d.SessionId)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_Present_Session");
        });

        modelBuilder.Entity<BoxOffice>(entity =>
        {
            entity.HasKey(e => e.Id).HasName("PK_CounterActivity");

            entity.ToTable("BoxOffice");

            entity.HasIndex(e => e.WorkerId, "IX_BoxOffice")
                .IsUnique()
                .HasFillFactor(80);

            entity.HasOne(d => d.Complex).WithMany(p => p.BoxOffices)
                .HasForeignKey(d => d.ComplexId)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_CounterActivity_Complex");

            entity.HasOne(d => d.Worker).WithOne(p => p.BoxOffice)
                .HasForeignKey<BoxOffice>(d => d.WorkerId)
                .HasConstraintName("FK_BoxOffice_User");
        });

        modelBuilder.Entity<Card>(entity =>
        {
            entity.ToTable("Card");

            entity.Property(e => e.CardSerialNumber).HasMaxLength(256);
            entity.Property(e => e.CardType).HasMaxLength(256);
            entity.Property(e => e.DeactivationDate).HasColumnType("datetime");
            entity.Property(e => e.IssueDate).HasColumnType("datetime");

            entity.HasOne(d => d.Athlete).WithMany(p => p.Cards)
                .HasForeignKey(d => d.AthleteId)
                .HasConstraintName("FK_Card_Athlete");

            entity.HasOne(d => d.Transaction).WithMany(p => p.Cards)
                .HasForeignKey(d => d.TransactionId)
                .HasConstraintName("FK_Card_Transaction");

            entity.HasOne(d => d.User).WithMany(p => p.Cards)
                .HasForeignKey(d => d.UserId)
                .HasConstraintName("FK_Card_User");
        });

        modelBuilder.Entity<CardIdentifier>(entity =>
        {
            entity.HasKey(e => e.Id).HasName("PK_CardIdentifier_1");

            entity.ToTable("CardIdentifier");

            entity.Property(e => e.Identifier)
                .HasMaxLength(256)
                .IsFixedLength();
        });

        modelBuilder.Entity<CardMember>(entity =>
        {
            entity.ToTable("CardMember");

            entity.Property(e => e.CardSerialNumber).HasMaxLength(256);
            entity.Property(e => e.FirstName).HasMaxLength(256);
            entity.Property(e => e.LastName).HasMaxLength(256);
            entity.Property(e => e.NationalCode).HasMaxLength(256);
        });

        modelBuilder.Entity<CardMemberVerifier>(entity =>
        {
            entity.ToTable("CardMemberVerifier");

            entity.Property(e => e.ExpierationDate).HasColumnType("datetime");
            entity.Property(e => e.Mobile).HasMaxLength(256);
        });

        modelBuilder.Entity<CardTariff>(entity =>
        {
            entity.ToTable("CardTariff");
        });

        modelBuilder.Entity<CardType>(entity =>
        {
            entity.ToTable("CardType");

            entity.Property(e => e.CardSeviceIds).HasMaxLength(256);
            entity.Property(e => e.Title).HasMaxLength(256);

            entity.HasOne(d => d.PaymentType).WithMany(p => p.CardTypes)
                .HasForeignKey(d => d.PaymentTypeId)
                .HasConstraintName("FK_CardType_PaymentType");
        });

        modelBuilder.Entity<CartablCoachingStatus>(entity =>
        {
            entity.ToTable("CartablCoachingStatus");

            entity.Property(e => e.Command).HasMaxLength(256);
            entity.Property(e => e.Description).HasMaxLength(256);
            entity.Property(e => e.StatusDate).HasColumnType("datetime");

            entity.HasOne(d => d.CoachInfo).WithMany(p => p.CartablCoachingStatuses)
                .HasForeignKey(d => d.CoachInfoId)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_CartablCoachingStatus_CoachInformation");

            entity.HasOne(d => d.Status).WithMany(p => p.CartablCoachingStatuses)
                .HasForeignKey(d => d.StatusId)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_CartablCoachingStatus_EnumerableValue");

            entity.HasOne(d => d.User).WithMany(p => p.CartablCoachingStatuses)
                .HasForeignKey(d => d.UserId)
                .HasConstraintName("FK_CartablCoachingStatus_User");
        });

        modelBuilder.Entity<CartableStatus>(entity =>
        {
            entity.ToTable("CartableStatus");

            entity.Property(e => e.Command).HasMaxLength(256);
            entity.Property(e => e.Description).HasMaxLength(256);
            entity.Property(e => e.StatusDate).HasColumnType("datetime");

            entity.HasOne(d => d.Status).WithMany(p => p.CartableStatuses)
                .HasForeignKey(d => d.StatusId)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_CartableStatus_EnumerableValue");

            entity.HasOne(d => d.User).WithMany(p => p.CartableStatuses)
                .HasForeignKey(d => d.UserId)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_CartableStatus_User");
        });

        modelBuilder.Entity<City>(entity =>
        {
            entity.HasKey(e => e.Id).HasName("PK_Cities_1");

            entity.ToTable("City");

            entity.Property(e => e.Cities).HasMaxLength(256);
            entity.Property(e => e.Province).HasMaxLength(256);
        });

        modelBuilder.Entity<Class>(entity =>
        {
            entity.ToTable("Class");

            entity.HasIndex(e => new { e.CourseId, e.IsActive }, "IX_CourseId_IsActive");

            entity.HasIndex(e => e.IsActive, "IX_IsActive");

            entity.HasIndex(e => e.Price, "IX_Price");

            entity.HasIndex(e => new { e.StartDate, e.FinishDate }, "IX_start_finishdate");

            entity.Property(e => e.Days).HasMaxLength(256);
            entity.Property(e => e.FinishDate).HasColumnType("datetime");
            entity.Property(e => e.StartDate).HasColumnType("datetime");
            entity.Property(e => e.Title).HasMaxLength(256);

            entity.HasOne(d => d.ClassDuration).WithMany(p => p.Classes)
                .HasForeignKey(d => d.ClassDurationId)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_Class_ClassDuration");

            entity.HasOne(d => d.ClassType).WithMany(p => p.ClassClassTypes)
                .HasForeignKey(d => d.ClassTypeId)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_Class_EnumerableValue");

            entity.HasOne(d => d.Coach).WithMany(p => p.Classes)
                .HasForeignKey(d => d.CoachId)
                .HasConstraintName("FK_Class_Coach");

            entity.HasOne(d => d.Course).WithMany(p => p.Classes)
                .HasForeignKey(d => d.CourseId)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_Class_Course");

            entity.HasOne(d => d.LimitationNavigation).WithMany(p => p.ClassLimitationNavigations)
                .HasForeignKey(d => d.Limitation)
                .HasConstraintName("FK_Class_EnumerableValue1");

            entity.HasOne(d => d.Schadule).WithMany(p => p.Classes)
                .HasForeignKey(d => d.SchaduleId)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_Class_Schadule");
        });

        modelBuilder.Entity<ClassDuration>(entity =>
        {
            entity.HasKey(e => e.Id).HasName("PK_Sanse");

            entity.ToTable("ClassDuration");

            entity.Property(e => e.Title).HasMaxLength(256);
        });

        modelBuilder.Entity<ClassReservation>(entity =>
        {
            entity.ToTable("ClassReservation");

            entity.Property(e => e.ConfirmationDate).HasColumnType("datetime");
            entity.Property(e => e.Mobile).HasMaxLength(256);
            entity.Property(e => e.ReferenceCode).HasMaxLength(256);
            entity.Property(e => e.RegisterDate).HasColumnType("datetime");
            entity.Property(e => e.TransactionId).HasMaxLength(256);

            entity.HasOne(d => d.AthleteClass).WithMany(p => p.ClassReservations)
                .HasForeignKey(d => d.AthleteClassId)
                .HasConstraintName("FK_ClassReservation_AthleteClass");

            entity.HasOne(d => d.Athlete).WithMany(p => p.ClassReservations)
                .HasForeignKey(d => d.AthleteId)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_ClassReservation_Athlete");

            entity.HasOne(d => d.Class).WithMany(p => p.ClassReservations)
                .HasForeignKey(d => d.ClassId)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_ClassReservation_Class");

            entity.HasOne(d => d.Complex).WithMany(p => p.ClassReservations)
                .HasForeignKey(d => d.ComplexId)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_ClassReservation_Complex");

            entity.HasOne(d => d.StatusNavigation).WithMany(p => p.ClassReservations)
                .HasForeignKey(d => d.Status)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_ClassReservation_EnumerableValue");

            entity.HasOne(d => d.Store).WithMany(p => p.ClassReservations)
                .HasForeignKey(d => d.StoreId)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_ClassReservation_Store");
        });

        modelBuilder.Entity<ClassTariff>(entity =>
        {
            entity.ToTable("ClassTariff");

            entity.Property(e => e.Price).HasColumnName("price");

            entity.HasOne(d => d.Course).WithMany(p => p.ClassTariffs)
                .HasForeignKey(d => d.CourseId)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_ClassTariff_Course");

            entity.HasOne(d => d.Place).WithMany(p => p.ClassTariffs)
                .HasForeignKey(d => d.PlaceId)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_ClassTariff_Place");
        });

        modelBuilder.Entity<Coach>(entity =>
        {
            entity.ToTable("Coach");

            entity.HasIndex(e => e.NationalCode, "IX_Coach").IsUnique();

            entity.Property(e => e.AccountNumber).HasMaxLength(256);
            entity.Property(e => e.BirthDay).HasColumnType("datetime");
            entity.Property(e => e.CellPhone).HasMaxLength(256);
            entity.Property(e => e.FirstName).HasMaxLength(256);
            entity.Property(e => e.InsuranceCode).HasMaxLength(256);
            entity.Property(e => e.LastName).HasMaxLength(256);
            entity.Property(e => e.MailAddress).HasMaxLength(256);
            entity.Property(e => e.NationalCode).HasMaxLength(256);
            entity.Property(e => e.PersonnelCode).HasMaxLength(256);
            entity.Property(e => e.Phone).HasMaxLength(256);
            entity.Property(e => e.RegisterDate).HasColumnType("datetime");
        });

        modelBuilder.Entity<CoachAcademic>(entity =>
        {
            entity.ToTable("CoachAcademic");

            entity.Property(e => e.DateOfDegree).HasColumnType("datetime");
            entity.Property(e => e.Evidence).HasMaxLength(256);
            entity.Property(e => e.StudyTitle).HasMaxLength(256);

            entity.HasOne(d => d.CoachInfo).WithMany(p => p.CoachAcademics)
                .HasForeignKey(d => d.CoachInfoId)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_CoachAcademic_CoachInformation");

            entity.HasOne(d => d.PlaceOfDegreeNavigation).WithMany(p => p.CoachAcademics)
                .HasForeignKey(d => d.PlaceOfDegree)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_CoachAcademic_Cities");
        });

        modelBuilder.Entity<CoachAccount>(entity =>
        {
            entity.ToTable("CoachAccount");

            entity.Property(e => e.AccountNumber).HasMaxLength(256);
            entity.Property(e => e.BankBranchCode).HasMaxLength(256);
            entity.Property(e => e.ShebaNumber).HasMaxLength(256);

            entity.HasOne(d => d.BankBranchNameNavigation).WithMany(p => p.CoachAccounts)
                .HasForeignKey(d => d.BankBranchName)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_CoachAccount_EnumerableValue");

            entity.HasOne(d => d.CoachInfo).WithMany(p => p.CoachAccounts)
                .HasForeignKey(d => d.CoachInfoId)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_CoachAccount_CoachInformation");
        });

        modelBuilder.Entity<CoachAttachment>(entity =>
        {
            entity.ToTable("CoachAttachment");

            entity.Property(e => e.UploadDate).HasColumnType("datetime");

            entity.HasOne(d => d.Attachment).WithMany(p => p.CoachAttachments)
                .HasForeignKey(d => d.AttachmentId)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_CoachAttachment_Attachment");

            entity.HasOne(d => d.CoachInfo).WithMany(p => p.CoachAttachments)
                .HasForeignKey(d => d.CoachInfoId)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_CoachAttachment_CoachInformation");
        });

        modelBuilder.Entity<CoachCompetition>(entity =>
        {
            entity.ToTable("CoachCompetition");

            entity.HasOne(d => d.CoachDegreeNavigation).WithMany(p => p.CoachCompetitions)
                .HasForeignKey(d => d.CoachDegree)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_Competition_EnumerableValue");

            entity.HasOne(d => d.Person).WithMany(p => p.CoachCompetitions)
                .HasForeignKey(d => d.PersonId)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_Competition_Person");

            entity.HasOne(d => d.Tournament).WithMany(p => p.CoachCompetitions)
                .HasForeignKey(d => d.TournamentId)
                .HasConstraintName("FK_Competition_Tournament");
        });

        modelBuilder.Entity<CoachComplex>(entity =>
        {
            entity.ToTable("CoachComplex");

            entity.HasOne(d => d.Coach).WithMany(p => p.CoachComplexes)
                .HasForeignKey(d => d.CoachId)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_CoachComplex_Coach");

            entity.HasOne(d => d.Complex).WithMany(p => p.CoachComplexes)
                .HasForeignKey(d => d.ComplexId)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_CoachComplex_Complex");
        });

        modelBuilder.Entity<CoachCourse>(entity =>
        {
            entity.ToTable("CoachCourse");

            entity.HasOne(d => d.CoachDegree).WithMany(p => p.CoachCourses)
                .HasForeignKey(d => d.CoachDegreeId)
                .HasConstraintName("FK_CoachCourse_EnumerableValue");

            entity.HasOne(d => d.Coach).WithMany(p => p.CoachCourses)
                .HasForeignKey(d => d.CoachId)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_CoachCourse_Coach");

            entity.HasOne(d => d.Complex).WithMany(p => p.CoachCourses)
                .HasForeignKey(d => d.ComplexId)
                .HasConstraintName("FK_CoachCourse_Complex");

            entity.HasOne(d => d.Course).WithMany(p => p.CoachCourses)
                .HasForeignKey(d => d.CourseId)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_CoachCourse_Course");
        });

        modelBuilder.Entity<CoachField>(entity =>
        {
            entity.ToTable("CoachField");

            entity.Property(e => e.ExpireDate).HasColumnType("datetime");
            entity.Property(e => e.TechnicalCode).HasMaxLength(256);

            entity.HasOne(d => d.Coach).WithMany(p => p.CoachFields)
                .HasForeignKey(d => d.CoachId)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_CoachField_Coach");

            entity.HasOne(d => d.Field).WithMany(p => p.CoachFields)
                .HasForeignKey(d => d.FieldId)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_CoachField_Field");
        });

        modelBuilder.Entity<CoachInformation>(entity =>
        {
            entity.ToTable("CoachInformation");

            entity.HasIndex(e => e.NationalCode, "IX_CoachInformation").IsUnique();

            entity.HasIndex(e => e.Username, "IX_Username");

            entity.Property(e => e.AddictionLetterGuid)
                .HasMaxLength(256)
                .HasColumnName("AddictionLetterGUID");
            entity.Property(e => e.AddictionLetterNo).HasMaxLength(256);
            entity.Property(e => e.BackgroundCheckLetterGuid)
                .HasMaxLength(256)
                .HasColumnName("BackgroundCheckLetterGUID");
            entity.Property(e => e.BackgroundCheckLetterNo).HasMaxLength(256);
            entity.Property(e => e.BirthDate).HasColumnType("datetime");
            entity.Property(e => e.EmergencyPhone).HasMaxLength(256);
            entity.Property(e => e.FatherName).HasMaxLength(256);
            entity.Property(e => e.FirstName).HasMaxLength(256);
            entity.Property(e => e.IdentityCode).HasMaxLength(256);
            entity.Property(e => e.InvitationDate).HasColumnType("datetime");
            entity.Property(e => e.LastName).HasMaxLength(256);
            entity.Property(e => e.MobileNumber).HasMaxLength(256);
            entity.Property(e => e.NationalCode).HasMaxLength(256);
            entity.Property(e => e.PassportNo).HasMaxLength(256);
            entity.Property(e => e.PhoneNumber).HasMaxLength(256);
            entity.Property(e => e.PromissoryNote).HasMaxLength(256);
            entity.Property(e => e.SacrificeStatus).HasMaxLength(256);
            entity.Property(e => e.Sect).HasMaxLength(256);
            entity.Property(e => e.Username).HasMaxLength(256);

            entity.HasOne(d => d.GenderNavigation).WithMany(p => p.CoachInformationGenderNavigations)
                .HasForeignKey(d => d.Gender)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_CoachInformation_EnumerableValue");

            entity.HasOne(d => d.MaritalStateNavigation).WithMany(p => p.CoachInformationMaritalStateNavigations)
                .HasForeignKey(d => d.MaritalState)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_CoachInformation_EnumerableValue1");

            entity.HasOne(d => d.MilitaryStatusNavigation).WithMany(p => p.CoachInformationMilitaryStatusNavigations)
                .HasForeignKey(d => d.MilitaryStatus)
                .HasConstraintName("FK_CoachInformation_EnumerableValue2");

            entity.HasOne(d => d.PlaceOfIssueNavigation).WithMany(p => p.CoachInformations)
                .HasForeignKey(d => d.PlaceOfIssue)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_CoachInformation_City");

            entity.HasOne(d => d.ReligionNavigation).WithMany(p => p.CoachInformationReligionNavigations)
                .HasForeignKey(d => d.Religion)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_CoachInformation_EnumerableValue3");

            entity.HasOne(d => d.StatusNavigation).WithMany(p => p.CoachInformationStatusNavigations)
                .HasForeignKey(d => d.Status)
                .HasConstraintName("FK_CoachInformation_EnumerableValue4");
        });

        modelBuilder.Entity<CoachIntroduce>(entity =>
        {
            entity.ToTable("CoachIntroduce");

            entity.Property(e => e.FirstName).HasMaxLength(256);
            entity.Property(e => e.LastName).HasMaxLength(256);
            entity.Property(e => e.PhoneNumber).HasMaxLength(256);

            entity.HasOne(d => d.CoachInfo).WithMany(p => p.CoachIntroduces)
                .HasForeignKey(d => d.CoachInfoId)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_CoachIntroduce_CoachInformation");
        });

        modelBuilder.Entity<CoachNoneOrganization>(entity =>
        {
            entity.HasKey(e => e.Id).HasName("PK_CoachingRecordsOutOfOrganization");

            entity.ToTable("CoachNoneOrganization");

            entity.Property(e => e.ComplexName).HasMaxLength(256);
            entity.Property(e => e.FinishTime).HasColumnType("datetime");
            entity.Property(e => e.ManagerName).HasMaxLength(256);
            entity.Property(e => e.PhoneNumber).HasMaxLength(256);
            entity.Property(e => e.StartTime).HasColumnType("datetime");

            entity.HasOne(d => d.CoachInfo).WithMany(p => p.CoachNoneOrganizations)
                .HasForeignKey(d => d.CoachInfoId)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_CoachingNoneOrganization_CoachInformation1");

            entity.HasOne(d => d.Field).WithMany(p => p.CoachNoneOrganizations)
                .HasForeignKey(d => d.FieldId)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_CoachingNoneOrganization_CoachInformation");
        });

        modelBuilder.Entity<CoachOrganization>(entity =>
        {
            entity.HasKey(e => e.Id).HasName("PK_CoachingOrganization");

            entity.ToTable("CoachOrganization");

            entity.Property(e => e.FinishDate).HasColumnType("datetime");
            entity.Property(e => e.ManagerName).HasMaxLength(256);
            entity.Property(e => e.StartDate).HasColumnType("datetime");

            entity.HasOne(d => d.CoachInfo).WithMany(p => p.CoachOrganizations)
                .HasForeignKey(d => d.CoachInfoId)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_CoachingOrganization_CoachInformation1");

            entity.HasOne(d => d.Field).WithMany(p => p.CoachOrganizations)
                .HasForeignKey(d => d.FieldId)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_CoachingOrganization_Field");
        });

        modelBuilder.Entity<CoachSpouse>(entity =>
        {
            entity.ToTable("CoachSpouse");

            entity.Property(e => e.BirthDate).HasColumnType("datetime");
            entity.Property(e => e.FirstName).HasMaxLength(256);
            entity.Property(e => e.IdentityCode).HasMaxLength(256);
            entity.Property(e => e.LastName).HasMaxLength(256);
            entity.Property(e => e.NationalCode).HasMaxLength(256);
            entity.Property(e => e.PhoneNumber).HasMaxLength(256);

            entity.HasOne(d => d.CoachInfo).WithMany(p => p.CoachSpouses)
                .HasForeignKey(d => d.CoachInfoId)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_CoachSpouse_CoachInformation");

            entity.HasOne(d => d.PlaceOfIssueNavigation).WithMany(p => p.CoachSpouses)
                .HasForeignKey(d => d.PlaceOfIssue)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_CoachSpouse_Cities");
        });

        modelBuilder.Entity<CoachTariff>(entity =>
        {
            entity.HasKey(e => e.Id).HasName("PK_CoachTariff_1");

            entity.ToTable("CoachTariff");

            entity.Property(e => e.FromDate).HasColumnType("datetime");
            entity.Property(e => e.Title).HasMaxLength(250);
            entity.Property(e => e.ToDate).HasColumnType("datetime");
        });

        modelBuilder.Entity<CoachTariffDetail>(entity =>
        {
            entity.HasKey(e => e.Id).HasName("PK_CoachTariff");

            entity.ToTable("CoachTariffDetail");

            entity.HasOne(d => d.CoachTarif).WithMany(p => p.CoachTariffDetails)
                .HasForeignKey(d => d.CoachTarifId)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_CoachTariffDetail_CoachTariff");

            entity.HasOne(d => d.FieldGroup).WithMany(p => p.CoachTariffDetails)
                .HasForeignKey(d => d.FieldGroupId)
                .HasConstraintName("FK_CoachTariff_EnumerableValue(GroupId)");

            entity.HasOne(d => d.Region).WithMany(p => p.CoachTariffDetails)
                .HasForeignKey(d => d.RegionId)
                .HasConstraintName("FK_CoachTariffDetail_Parish");
        });

        modelBuilder.Entity<CoachWorkflow>(entity =>
        {
            entity.ToTable("CoachWorkflow");

            entity.Property(e => e.Date).HasColumnType("datetime");
            entity.Property(e => e.Description).HasMaxLength(256);

            entity.HasOne(d => d.CoachInfo).WithMany(p => p.CoachWorkflows)
                .HasForeignKey(d => d.CoachInfoId)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_CoachWorkflow_CoachInformation");

            entity.HasOne(d => d.Status).WithMany(p => p.CoachWorkflows)
                .HasForeignKey(d => d.StatusId)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_CoachWorkflow_EnumerableValue");

            entity.HasOne(d => d.User).WithMany(p => p.CoachWorkflows)
                .HasForeignKey(d => d.UserId)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_CoachWorkflow_User");
        });

        modelBuilder.Entity<CoachingCertificate>(entity =>
        {
            entity.HasKey(e => e.Id).HasName("PK_CoachingRecords");

            entity.ToTable("CoachingCertificate");

            entity.Property(e => e.ExpireDate).HasColumnType("datetime");
            entity.Property(e => e.GraduationDate).HasColumnType("datetime");

            entity.HasOne(d => d.CoachInfo).WithMany(p => p.CoachingCertificates)
                .HasForeignKey(d => d.CoachInfoId)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_CoachingRecords_CoachInformation");

            entity.HasOne(d => d.CoachingDegreeNavigation).WithMany(p => p.CoachingCertificates)
                .HasForeignKey(d => d.CoachingDegree)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_CoachingRecords_EnumerableValue");

            entity.HasOne(d => d.Field).WithMany(p => p.CoachingCertificates)
                .HasForeignKey(d => d.FieldId)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_CoachingRecords_Field");
        });

        modelBuilder.Entity<Complex>(entity =>
        {
            entity.ToTable("Complex");

            entity.Property(e => e.AccountNumber).HasMaxLength(256);
            entity.Property(e => e.Code).HasMaxLength(256);
            entity.Property(e => e.CodePrefix).HasMaxLength(256);
            entity.Property(e => e.EmailAddress).HasMaxLength(256);
            entity.Property(e => e.Fax).HasMaxLength(256);
            entity.Property(e => e.Ip).HasMaxLength(256);
            entity.Property(e => e.LastConnectionDate).HasColumnType("datetime");
            entity.Property(e => e.Location).HasMaxLength(256);
            entity.Property(e => e.Phone).HasMaxLength(256);
            entity.Property(e => e.PostalCode).HasMaxLength(256);
            entity.Property(e => e.Title).HasMaxLength(256);
            entity.Property(e => e.TransmissionKey)
                .HasMaxLength(256)
                .HasDefaultValueSql("(newid())");

            entity.HasOne(d => d.ActivityNavigation).WithMany(p => p.ComplexActivityNavigations).HasForeignKey(d => d.Activity);

            entity.HasOne(d => d.ComplexManager).WithMany(p => p.ComplexComplexManagers)
                .HasForeignKey(d => d.ComplexManagerId)
                .HasConstraintName("FK_Complex_User");

            entity.HasOne(d => d.ComplexTypeNavigation).WithMany(p => p.ComplexComplexTypeNavigations).HasForeignKey(d => d.ComplexType);

            entity.HasOne(d => d.DependencyNavigation).WithMany(p => p.ComplexDependencyNavigations).HasForeignKey(d => d.Dependency);

            entity.HasOne(d => d.FinancialManager).WithMany(p => p.ComplexFinancialManagers)
                .HasForeignKey(d => d.FinancialManagerId)
                .HasConstraintName("FK_Complex_User1");

            entity.HasOne(d => d.GenderNavigation).WithMany(p => p.ComplexGenderNavigations).HasForeignKey(d => d.Gender);

            entity.HasOne(d => d.Parish).WithMany(p => p.Complexes)
                .HasForeignKey(d => d.ParishId)
                .HasConstraintName("FK_Complex_Parish");

            entity.HasOne(d => d.UsageNavigation).WithMany(p => p.ComplexUsageNavigations).HasForeignKey(d => d.Usage);
        });

        modelBuilder.Entity<ComplexDiscount>(entity =>
        {
            entity.HasKey(e => e.Id).HasFillFactor(80);

            entity.ToTable("ComplexDiscount");

            entity.HasOne(d => d.Complex).WithMany(p => p.ComplexDiscounts)
                .HasForeignKey(d => d.ComplexId)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_ComplexDiscount_Complex");

            entity.HasOne(d => d.Discount).WithMany(p => p.ComplexDiscounts)
                .HasForeignKey(d => d.DiscountId)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_ComplexDiscount_DiscountType");
        });

        modelBuilder.Entity<ComplexFinancialManager>(entity =>
        {
            entity.HasKey(e => e.Id).HasName("PK_ComplexFinansioalManager");

            entity.ToTable("ComplexFinancialManager");

            entity.HasIndex(e => new { e.UserId, e.ComplexId }, "IX_ComplexFinansioalManager").IsUnique();

            entity.HasOne(d => d.Complex).WithMany(p => p.ComplexFinancialManagers)
                .HasForeignKey(d => d.ComplexId)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_ComplexFinansioalManager_Complex");

            entity.HasOne(d => d.User).WithMany(p => p.ComplexFinancialManagersNavigation)
                .HasForeignKey(d => d.UserId)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_ComplexFinansioalManager_User");
        });

        modelBuilder.Entity<ComplexSuspension>(entity =>
        {
            entity.ToTable("ComplexSuspension");

            entity.HasIndex(e => new { e.ComplexId, e.SuspensionDate }, "UQ_ComplexSuspension").IsUnique();

            entity.Property(e => e.SuspensionDate).HasColumnType("datetime");

            entity.HasOne(d => d.Complex).WithMany(p => p.ComplexSuspensions)
                .HasForeignKey(d => d.ComplexId)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_ComplexSuspension_Complex1");
        });

        modelBuilder.Entity<Contract>(entity =>
        {
            entity.ToTable("Contract");

            entity.Property(e => e.BirthDayDate).HasColumnType("datetime");
            entity.Property(e => e.CellPhone).HasMaxLength(256);
            entity.Property(e => e.ExpireDate).HasColumnType("datetime");
            entity.Property(e => e.FatherName).HasMaxLength(256);
            entity.Property(e => e.FirstName).HasMaxLength(256);
            entity.Property(e => e.InvoiceNumber).HasMaxLength(256);
            entity.Property(e => e.LastName).HasMaxLength(256);
            entity.Property(e => e.MailAddress).HasMaxLength(256);
            entity.Property(e => e.NationalCode).HasMaxLength(256);
            entity.Property(e => e.Phone).HasMaxLength(256);
            entity.Property(e => e.StartDate).HasColumnType("datetime");

            entity.HasOne(d => d.Asset).WithMany(p => p.Contracts)
                .HasForeignKey(d => d.AssetId)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_Contract_Asset");
        });

        modelBuilder.Entity<Course>(entity =>
        {
            entity.HasKey(e => e.Id).HasFillFactor(80);

            entity.ToTable("Course");

            entity.HasOne(d => d.CourseLevelNavigation).WithMany(p => p.CourseCourseLevelNavigations)
                .HasForeignKey(d => d.CourseLevel)
                .HasConstraintName("FK_Course_EnumerableValue2");

            entity.HasOne(d => d.Field).WithMany(p => p.Courses)
                .HasForeignKey(d => d.FieldId)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_Course_Field");

            entity.HasOne(d => d.FieldTendency).WithMany(p => p.Courses)
                .HasForeignKey(d => d.FieldTendencyId)
                .HasConstraintName("FK_Course_FieldTendency");

            entity.HasOne(d => d.GenderNavigation).WithMany(p => p.CourseGenderNavigations)
                .HasForeignKey(d => d.Gender)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_Course_EnumerableValue1");

            entity.HasOne(d => d.TypeNavigation).WithMany(p => p.CourseTypeNavigations)
                .HasForeignKey(d => d.Type)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_Course_EnumerableValue");
        });

        modelBuilder.Entity<Credit>(entity =>
        {
            entity.HasKey(e => e.Id).HasName("PK_CreditCard");

            entity.ToTable("Credit");

            entity.Property(e => e.CardSeviceIds).HasMaxLength(256);
            entity.Property(e => e.ExpierationDateLimit).HasColumnType("datetime");
            entity.Property(e => e.InvoiceNumber).HasMaxLength(256);
            entity.Property(e => e.LetterId).HasMaxLength(256);
            entity.Property(e => e.Settelment).HasMaxLength(256);

            entity.HasOne(d => d.CardType).WithMany(p => p.Credits)
                .HasForeignKey(d => d.CardTypeId)
                .HasConstraintName("FK_Credit_CardType");

            entity.HasOne(d => d.Organization).WithMany(p => p.Credits)
                .HasForeignKey(d => d.OrganizationId)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_Credit_Organization");
        });

        modelBuilder.Entity<CreditCard>(entity =>
        {
            entity.HasKey(e => e.Id).HasName("PK_CardIdentifier");

            entity.ToTable("CreditCard");

            entity.Property(e => e.CardIdentifier).HasMaxLength(256);
            entity.Property(e => e.CardNumber).HasMaxLength(256);
            entity.Property(e => e.CardSerialNumber).HasMaxLength(256);
            entity.Property(e => e.DeactivationDate).HasColumnType("datetime");
            entity.Property(e => e.ExpierationDate).HasColumnType("datetime");
            entity.Property(e => e.IssuDate).HasColumnType("datetime");
            entity.Property(e => e.MemberId).HasColumnName("MemberID");
            entity.Property(e => e.MobileNumber).HasMaxLength(256);
            entity.Property(e => e.UsedCreditCard).HasDefaultValue(false);

            entity.HasOne(d => d.Member).WithMany(p => p.CreditCards)
                .HasForeignKey(d => d.MemberId)
                .HasConstraintName("FK_CreditCard_CardMember");
        });

        modelBuilder.Entity<CreditCharge>(entity =>
        {
            entity.ToTable("CreditCharge");

            entity.Property(e => e.LastUpdate).HasColumnType("datetime");
            entity.Property(e => e.User).HasMaxLength(256);

            entity.HasOne(d => d.ChargeType).WithMany(p => p.CreditChargeChargeTypes)
                .HasForeignKey(d => d.ChargeTypeId)
                .HasConstraintName("FK_CreditCharge_EnumerableValue");

            entity.HasOne(d => d.Transaction).WithMany(p => p.CreditCharges)
                .HasForeignKey(d => d.TransactionId)
                .HasConstraintName("FK_CreditCharge_Transaction");

            entity.HasOne(d => d.UsageNavigation).WithMany(p => p.CreditChargeUsageNavigations)
                .HasForeignKey(d => d.Usage)
                .HasConstraintName("FK_CreditChargeUsage_EnumerableValue");
        });

        modelBuilder.Entity<CreditChargeConfirmation>(entity =>
        {
            entity.ToTable("CreditChargeConfirmation");

            entity.Property(e => e.LastUpdate).HasColumnType("datetime");

            entity.HasOne(d => d.CreditCard).WithMany(p => p.CreditChargeConfirmations)
                .HasForeignKey(d => d.CreditCardId)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_CreditChargeConfirmation_CreditCard");

            entity.HasOne(d => d.User).WithMany(p => p.CreditChargeConfirmations)
                .HasForeignKey(d => d.UserId)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_CreditChargeConfirmation_User");
        });

        modelBuilder.Entity<Discount>(entity =>
        {
            entity.ToTable("Discount");

            entity.HasIndex(e => new { e.DiscountDate, e.ComplexId, e.ClientId }, "IX_DiscountDate_ComplexId_ClientId");

            entity.HasIndex(e => e.TransactionId, "IX_TransactionId");

            entity.Property(e => e.DiscountDate).HasColumnType("datetime");
            entity.Property(e => e.DiscountDocument).HasMaxLength(256);

            entity.HasOne(d => d.DiscountType).WithMany(p => p.Discounts)
                .HasForeignKey(d => d.DiscountTypeId)
                .HasConstraintName("FK_Discount_DiscountType");

            entity.HasOne(d => d.OrganizationDiscount).WithMany(p => p.Discounts)
                .HasForeignKey(d => d.OrganizationDiscountId)
                .HasConstraintName("FK_Discount_OrganizationDiscount");

            entity.HasOne(d => d.Transaction).WithMany(p => p.Discounts)
                .HasForeignKey(d => d.TransactionId)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_Discount_Transaction");
        });

        modelBuilder.Entity<DiscountType>(entity =>
        {
            entity.ToTable("DiscountType");

            entity.Property(e => e.Title).HasMaxLength(256);

            entity.HasOne(d => d.CourseType).WithMany(p => p.DiscountTypeCourseTypes)
                .HasForeignKey(d => d.CourseTypeId)
                .HasConstraintName("FK_DiscountType_EnumerableValue");

            entity.HasOne(d => d.DiscountGroup).WithMany(p => p.DiscountTypeDiscountGroups)
                .HasForeignKey(d => d.DiscountGroupId)
                .HasConstraintName("FK_DiscountType_EnumerableValue1");
        });

        modelBuilder.Entity<District>(entity =>
        {
            entity.ToTable("District");

            entity.Property(e => e.Title).HasMaxLength(256);

            entity.HasOne(d => d.Region).WithMany(p => p.Districts)
                .HasForeignKey(d => d.RegionId)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_District_Region");
        });

        modelBuilder.Entity<DraftClass>(entity =>
        {
            entity.ToTable("DraftClass");

            entity.Property(e => e.Days).HasMaxLength(256);
            entity.Property(e => e.FinishDate).HasColumnType("datetime");
            entity.Property(e => e.StartDate).HasColumnType("datetime");
            entity.Property(e => e.Title).HasMaxLength(256);

            entity.HasOne(d => d.Cartable).WithMany(p => p.DraftClasses)
                .HasForeignKey(d => d.CartableId)
                .HasConstraintName("FK_DraftClass_CartableStatus");

            entity.HasOne(d => d.ClassDuration).WithMany(p => p.DraftClasses)
                .HasForeignKey(d => d.ClassDurationId)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_DraftClass_ClassDuration");

            entity.HasOne(d => d.ClassType).WithMany(p => p.DraftClassClassTypes)
                .HasForeignKey(d => d.ClassTypeId)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_DraftClass_ClassTypeId");

            entity.HasOne(d => d.Coach).WithMany(p => p.DraftClasses)
                .HasForeignKey(d => d.CoachId)
                .HasConstraintName("FK_DraftClass_Coach");

            entity.HasOne(d => d.Course).WithMany(p => p.DraftClasses)
                .HasForeignKey(d => d.CourseId)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_DraftClass_Course");

            entity.HasOne(d => d.DraftTarrif).WithMany(p => p.DraftClasses)
                .HasForeignKey(d => d.DraftTarrifId)
                .HasConstraintName("FK_DraftClass_DraftClassTariff");

            entity.HasOne(d => d.LimitationNavigation).WithMany(p => p.DraftClassLimitationNavigations)
                .HasForeignKey(d => d.Limitation)
                .HasConstraintName("FK_DraftClass_Limitation");

            entity.HasOne(d => d.Schadule).WithMany(p => p.DraftClasses)
                .HasForeignKey(d => d.SchaduleId)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_DraftClass_DraftSchadule");
        });

        modelBuilder.Entity<DraftClassTariff>(entity =>
        {
            entity.ToTable("DraftClassTariff");

            entity.HasOne(d => d.Course).WithMany(p => p.DraftClassTariffs)
                .HasForeignKey(d => d.CourseId)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_DraftClassTariff_Course");

            entity.HasOne(d => d.Place).WithMany(p => p.DraftClassTariffs)
                .HasForeignKey(d => d.PlaceId)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_DraftClassTariff_Place");

            entity.HasOne(d => d.StatusNavigation).WithMany(p => p.DraftClassTariffs)
                .HasForeignKey(d => d.Status)
                .HasConstraintName("FK_DraftClassTariff_EnumerableValue");
        });

        modelBuilder.Entity<DraftSchadule>(entity =>
        {
            entity.ToTable("DraftSchadule");

            entity.HasOne(d => d.MonthNavigation).WithMany(p => p.DraftSchaduleMonthNavigations)
                .HasForeignKey(d => d.Month)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_DraftSchadule_Month");

            entity.HasOne(d => d.Place).WithMany(p => p.DraftSchadules)
                .HasForeignKey(d => d.PlaceId)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_DraftSchadule_Place");

            entity.HasOne(d => d.StatusNavigation).WithMany(p => p.DraftSchaduleStatusNavigations)
                .HasForeignKey(d => d.Status)
                .HasConstraintName("FK_DraftSchadule_Status");
        });

        modelBuilder.Entity<DraftSession>(entity =>
        {
            entity.HasKey(e => e.Id).HasName("PK_Table_1_1");

            entity.ToTable("DraftSession");

            entity.Property(e => e.FinishTime).HasColumnType("datetime");
            entity.Property(e => e.StartTime).HasColumnType("datetime");
        });

        modelBuilder.Entity<ElectronicPayment>(entity =>
        {
            entity.ToTable("ElectronicPayment");

            entity.Property(e => e.CarId).HasMaxLength(256);
            entity.Property(e => e.CellPhone).HasMaxLength(256);
            entity.Property(e => e.PayDate).HasColumnType("datetime");
            entity.Property(e => e.RefNum).HasMaxLength(256);

            entity.HasOne(d => d.Class).WithMany(p => p.ElectronicPayments)
                .HasForeignKey(d => d.ClassId)
                .HasConstraintName("FK_ElectronicPayment_Class");

            entity.HasOne(d => d.Complex).WithMany(p => p.ElectronicPayments)
                .HasForeignKey(d => d.ComplexId)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_ElectronicPayment_Complex");

            entity.HasOne(d => d.StatusNavigation).WithMany(p => p.ElectronicPayments)
                .HasForeignKey(d => d.Status)
                .HasConstraintName("FK_ElectronicPayment_EnumerableValue");

            entity.HasOne(d => d.Transaction).WithMany(p => p.ElectronicPayments)
                .HasForeignKey(d => d.TransactionId)
                .HasConstraintName("FK_ElectronicPayment_Transaction");
        });

        modelBuilder.Entity<ElectronicPaymentLog>(entity =>
        {
            entity.ToTable("ElectronicPaymentLog");

            entity.Property(e => e.CellPhone).HasMaxLength(256);
            entity.Property(e => e.PayDate).HasColumnType("datetime");
            entity.Property(e => e.RefNum).HasMaxLength(256);

            entity.HasOne(d => d.Class).WithMany(p => p.ElectronicPaymentLogs)
                .HasForeignKey(d => d.ClassId)
                .HasConstraintName("FK_ElectronicPaymentLog_Class");

            entity.HasOne(d => d.Complex).WithMany(p => p.ElectronicPaymentLogs)
                .HasForeignKey(d => d.ComplexId)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_ElectronicPaymentLog_Complex");

            entity.HasOne(d => d.StatusNavigation).WithMany(p => p.ElectronicPaymentLogs)
                .HasForeignKey(d => d.Status)
                .HasConstraintName("FK_ElectronicPaymentLog_EnumerableValue");

            entity.HasOne(d => d.Transaction).WithMany(p => p.ElectronicPaymentLogs)
                .HasForeignKey(d => d.TransactionId)
                .HasConstraintName("FK_ElectronicPaymentLog_Transaction");
        });

        modelBuilder.Entity<Enumerable>(entity =>
        {
            entity.HasKey(e => e.Id).HasName("PK_MetadataEnumerable");

            entity.ToTable("Enumerable");

            entity.Property(e => e.Title).HasMaxLength(250);
        });

        modelBuilder.Entity<EnumerableValue>(entity =>
        {
            entity.HasKey(e => e.Id).HasName("PK_MetadataEnumerableValue");

            entity.ToTable("EnumerableValue");

            entity.HasIndex(e => new { e.EnumerableId, e.Title }, "IX_EnumerableValue").IsUnique();

            entity.HasIndex(e => new { e.Value, e.EnumerableId }, "IX_MetadataValue").IsUnique();

            entity.Property(e => e.Id).ValueGeneratedNever();
            entity.Property(e => e.IsActive).HasDefaultValue(true);
            entity.Property(e => e.Title).HasMaxLength(250);
            entity.Property(e => e.Value).HasMaxLength(250);

            entity.HasOne(d => d.Enumerable).WithMany(p => p.EnumerableValues)
                .HasForeignKey(d => d.EnumerableId)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_EnumerableValue_Enumerable");

            entity.HasOne(d => d.Parent).WithMany(p => p.InverseParent)
                .HasForeignKey(d => d.ParentId)
                .HasConstraintName("FK_EnumerableValue_EnumerableValue");
        });

        modelBuilder.Entity<ExceptionLog>(entity =>
        {
            entity
                .HasNoKey()
                .ToTable("ExceptionLog");

            entity.Property(e => e.ClientIp).HasMaxLength(256);
            entity.Property(e => e.Id).ValueGeneratedOnAdd();
            entity.Property(e => e.LogTime).HasColumnType("datetime");
            entity.Property(e => e.UserName).HasMaxLength(256);
        });

        modelBuilder.Entity<Field>(entity =>
        {
            entity.ToTable("Field");

            entity.Property(e => e.Code).HasMaxLength(256);
            entity.Property(e => e.Title).HasMaxLength(256);

            entity.HasOne(d => d.Group).WithMany(p => p.Fields)
                .HasForeignKey(d => d.GroupId)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_Field_EnumerableValue");
        });

        modelBuilder.Entity<FieldCompetition>(entity =>
        {
            entity.ToTable("FieldCompetition");

            entity.Property(e => e.Code).HasMaxLength(50);
            entity.Property(e => e.Description).HasMaxLength(256);
            entity.Property(e => e.Title).HasMaxLength(256);
        });

        modelBuilder.Entity<FieldInformation>(entity =>
        {
            entity.HasKey(e => e.Id).HasName("PK_FieldInformatin");

            entity.ToTable("FieldInformation");

            entity.Property(e => e.Year).HasMaxLength(50);

            entity.HasOne(d => d.AgeGroupNavigation).WithMany(p => p.FieldInformations)
                .HasForeignKey(d => d.AgeGroup)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_FieldInformation_AgeGroup");

            entity.HasOne(d => d.CompetitionTypeNavigation).WithMany(p => p.FieldInformationCompetitionTypeNavigations)
                .HasForeignKey(d => d.CompetitionType)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_FieldInformation_CompetitionType");

            entity.HasOne(d => d.Field).WithMany(p => p.FieldInformations)
                .HasForeignKey(d => d.FieldId)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_FieldInformation_FieldCompetition");

            entity.HasOne(d => d.GenderNavigation).WithMany(p => p.FieldInformationGenderNavigations)
                .HasForeignKey(d => d.Gender)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_FieldInformation_Gender");
        });

        modelBuilder.Entity<FieldTendency>(entity =>
        {
            entity.HasKey(e => e.Id).HasName("PK_FieldsTendency");

            entity.ToTable("FieldTendency");

            entity.Property(e => e.Title).HasMaxLength(256);

            entity.HasOne(d => d.Field).WithMany(p => p.FieldTendencies)
                .HasForeignKey(d => d.FieldId)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_FieldsTendency_Field");
        });

        modelBuilder.Entity<Finance>(entity =>
        {
            entity.ToTable("Finance");

            entity.HasIndex(e => new { e.ComplexId, e.SubjectCode, e.Year, e.Month }, "IX_Finance").IsUnique();

            entity.Property(e => e.Amount).HasColumnType("decimal(18, 0)");
            entity.Property(e => e.CreateDate).HasColumnType("datetime");
            entity.Property(e => e.DocumentDate).HasColumnType("datetime");
            entity.Property(e => e.DocumentNumber).HasMaxLength(256);
            entity.Property(e => e.SubjectCode).HasMaxLength(256);

            entity.HasOne(d => d.Complex).WithMany(p => p.Finances)
                .HasForeignKey(d => d.ComplexId)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_Finance_Complex");

            entity.HasOne(d => d.MonthNavigation).WithMany(p => p.Finances)
                .HasForeignKey(d => d.Month)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_Finance_EnumerableValue1");
        });

        modelBuilder.Entity<GiveBackMoney>(entity =>
        {
            entity.HasKey(e => e.Id).HasName("PK__GiveBack__3214EC07D5AFFBCE");

            entity.ToTable("GiveBackMoney");

            entity.HasOne(d => d.Transaction).WithMany(p => p.GiveBackMoneys)
                .HasForeignKey(d => d.TransactionId)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_GiveBackMoney_Transaction");
        });

        modelBuilder.Entity<Inventory>(entity =>
        {
            entity.ToTable("Inventory");

            entity.HasIndex(e => new { e.StoreId, e.CourseTypeId }, "UQ_InventoryStore").IsUnique();

            entity.HasOne(d => d.Store).WithMany(p => p.Inventories)
                .HasForeignKey(d => d.StoreId)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_Inventory_Store");
        });

        modelBuilder.Entity<Manager>(entity =>
        {
            entity.ToTable("Manager");

            entity.Property(e => e.Describtion)
                .HasMaxLength(10)
                .IsFixedLength();

            entity.HasOne(d => d.Person).WithMany(p => p.Managers)
                .HasForeignKey(d => d.PersonId)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_Manager_Person");

            entity.HasOne(d => d.Tournament).WithMany(p => p.Managers)
                .HasForeignKey(d => d.TournamentId)
                .HasConstraintName("FK_Manager_Tournament");
        });

        modelBuilder.Entity<MartyrsAttachment>(entity =>
        {
            entity.ToTable("MartyrsAttachment");

            entity.Property(e => e.UploadDate).HasColumnType("datetime");

            entity.HasOne(d => d.Attachment).WithMany(p => p.MartyrsAttachments)
                .HasForeignKey(d => d.AttachmentId)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_MartyrsAttachment_Attachment");

            entity.HasOne(d => d.MartyrsInfoNavigation).WithMany(p => p.MartyrsAttachments)
                .HasForeignKey(d => d.MartyrsInfo)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_MartyrsAttachment_MartyrsInformation");
        });

        modelBuilder.Entity<MartyrsDiscount>(entity =>
        {
            entity.ToTable("MartyrsDiscount");

            entity.Property(e => e.ExpireDate).HasColumnType("datetime");

            entity.HasOne(d => d.MartyrsInfo).WithMany(p => p.MartyrsDiscounts)
                .HasForeignKey(d => d.MartyrsInfoId)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_MartyrsDiscount_MartyrsInformation");
        });

        modelBuilder.Entity<MartyrsInformation>(entity =>
        {
            entity.ToTable("MartyrsInformation");

            entity.Property(e => e.BirthDate).HasColumnType("datetime");
            entity.Property(e => e.EmergencyPhone).HasMaxLength(256);
            entity.Property(e => e.FatherName).HasMaxLength(256);
            entity.Property(e => e.FirstName).HasMaxLength(256);
            entity.Property(e => e.IdentityCode).HasMaxLength(256);
            entity.Property(e => e.InvitationDate).HasColumnType("datetime");
            entity.Property(e => e.LastName).HasMaxLength(256);
            entity.Property(e => e.MobileNumber).HasMaxLength(256);
            entity.Property(e => e.NationalCode).HasMaxLength(256);
            entity.Property(e => e.ParishId).HasMaxLength(256);
            entity.Property(e => e.PercentOfVetern).HasMaxLength(256);
            entity.Property(e => e.PhoneNumber).HasMaxLength(256);
            entity.Property(e => e.RatioWithMartyrs).HasMaxLength(256);
            entity.Property(e => e.Sect).HasMaxLength(256);
            entity.Property(e => e.TypeOfDisability).HasMaxLength(256);
            entity.Property(e => e.TypeOfVetern).HasMaxLength(256);
            entity.Property(e => e.UserName).HasMaxLength(256);

            entity.HasOne(d => d.Complex).WithMany(p => p.MartyrsInformations)
                .HasForeignKey(d => d.ComplexId)
                .HasConstraintName("FK_MartyrsInformation_Complex");

            entity.HasOne(d => d.GenderNavigation).WithMany(p => p.MartyrsInformationGenderNavigations)
                .HasForeignKey(d => d.Gender)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_MartyrsInformation_EnumerableValue");

            entity.HasOne(d => d.MaritalStateNavigation).WithMany(p => p.MartyrsInformationMaritalStateNavigations)
                .HasForeignKey(d => d.MaritalState)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_MartyrsInformation_EnumerableValue3");

            entity.HasOne(d => d.MilitaryStateNavigation).WithMany(p => p.MartyrsInformationMilitaryStateNavigations)
                .HasForeignKey(d => d.MilitaryState)
                .HasConstraintName("FK_MartyrsInformation_EnumerableValue5");

            entity.HasOne(d => d.PlaceOfIssueNavigation).WithMany(p => p.MartyrsInformations)
                .HasForeignKey(d => d.PlaceOfIssue)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_MartyrsInformation_City");

            entity.HasOne(d => d.ReligionNavigation).WithMany(p => p.MartyrsInformationReligionNavigations)
                .HasForeignKey(d => d.Religion)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_MartyrsInformation_EnumerableValue6");

            entity.HasOne(d => d.StatusNavigation).WithMany(p => p.MartyrsInformationStatusNavigations)
                .HasForeignKey(d => d.Status)
                .HasConstraintName("FK_MartyrsInformation_EnumerableValue2");

            entity.HasOne(d => d.TypeOfServiceNavigation).WithMany(p => p.MartyrsInformationTypeOfServiceNavigations)
                .HasForeignKey(d => d.TypeOfService)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_MartyrsInformation_EnumerableValue1");
        });

        modelBuilder.Entity<MartyrsStatus>(entity =>
        {
            entity.ToTable("MartyrsStatus");

            entity.Property(e => e.Command).HasMaxLength(256);
            entity.Property(e => e.Description).HasMaxLength(256);
            entity.Property(e => e.StatusDate).HasColumnType("datetime");

            entity.HasOne(d => d.MartyrsInformation).WithMany(p => p.MartyrsStatuses)
                .HasForeignKey(d => d.MartyrsInformationId)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_MartyrsStatus_MartyrsInformation");

            entity.HasOne(d => d.Status).WithMany(p => p.MartyrsStatuses)
                .HasForeignKey(d => d.StatusId)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_MartyrsStatus_EnumerableValue");

            entity.HasOne(d => d.User).WithMany(p => p.MartyrsStatuses)
                .HasForeignKey(d => d.UserId)
                .HasConstraintName("FK_MartyrsStatus_User");
        });

        modelBuilder.Entity<Match>(entity =>
        {
            entity.ToTable("Match");

            entity.Property(e => e.ComplexTitle).HasMaxLength(256);
            entity.Property(e => e.Draw).HasMaxLength(256);
            entity.Property(e => e.FinishDate).HasColumnType("datetime");
            entity.Property(e => e.StartDate).HasColumnType("datetime");
            entity.Property(e => e.Winner).HasMaxLength(256);

            entity.HasOne(d => d.Medicine).WithMany(p => p.Matches)
                .HasForeignKey(d => d.MedicineId)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_Match_Medicine");

            entity.HasOne(d => d.StatusNavigation).WithMany(p => p.Matches)
                .HasForeignKey(d => d.Status)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_Match_EnumerableValue");

            entity.HasOne(d => d.TournamentDetail).WithMany(p => p.Matches)
                .HasForeignKey(d => d.TournamentDetailId)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_Match_TournamentDetail");
        });

        modelBuilder.Entity<MatchTeamScore>(entity =>
        {
            entity.ToTable("MatchTeamScore");

            entity.HasOne(d => d.Match).WithMany(p => p.MatchTeamScores)
                .HasForeignKey(d => d.MatchId)
                .HasConstraintName("FK_MatchTeamScore_Match");

            entity.HasOne(d => d.Team).WithMany(p => p.MatchTeamScores)
                .HasForeignKey(d => d.TeamId)
                .HasConstraintName("FK_MatchTeamScore_Team");
        });

        modelBuilder.Entity<Medicine>(entity =>
        {
            entity.ToTable("Medicine");

            entity.HasOne(d => d.MedicineTypeNavigation).WithMany(p => p.Medicines)
                .HasForeignKey(d => d.MedicineType)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_Medicine_EnumerableValue");

            entity.HasOne(d => d.Person).WithMany(p => p.Medicines)
                .HasForeignKey(d => d.PersonId)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_Medicine_Person");

            entity.HasOne(d => d.Tournament).WithMany(p => p.Medicines)
                .HasForeignKey(d => d.TournamentId)
                .HasConstraintName("FK_Medicine_Tournament");

            entity.HasOne(d => d.User).WithMany(p => p.Medicines)
                .HasForeignKey(d => d.UserId)
                .HasConstraintName("FK_Medicine_User");
        });

        modelBuilder.Entity<Message>(entity =>
        {
            entity.ToTable("Message");

            entity.Property(e => e.FromDate).HasColumnType("datetime");
            entity.Property(e => e.Title).HasMaxLength(256);
            entity.Property(e => e.ToDate).HasColumnType("datetime");

            entity.HasOne(d => d.SenderNavigation).WithMany(p => p.Messages)
                .HasForeignKey(d => d.Sender)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_Message_User");
        });

        modelBuilder.Entity<ModificationLog>(entity =>
        {
            entity.ToTable("ModificationLog");

            entity.Property(e => e.ChangeTime).HasColumnType("datetime");
            entity.Property(e => e.ChangeType).HasMaxLength(256);
            entity.Property(e => e.ClientIp).HasMaxLength(256);
            entity.Property(e => e.EntityName).HasMaxLength(256);

            entity.HasOne(d => d.Modifier).WithMany(p => p.ModificationLogs)
                .HasForeignKey(d => d.ModifierId)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_ModificationLog_ModificationLog");
        });

        modelBuilder.Entity<OrganisationCardAsset>(entity =>
        {
            entity.ToTable("OrganisationCardAsset");

            entity.Property(e => e.ExpireDate).HasColumnType("datetime");
            entity.Property(e => e.StartDate).HasColumnType("datetime");
            entity.Property(e => e.Title).HasMaxLength(256);

            entity.HasOne(d => d.Organisation).WithMany(p => p.OrganisationCardAssets)
                .HasForeignKey(d => d.OrganisationId)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_OrganisationCardAsset_Organization");
        });

        modelBuilder.Entity<Organization>(entity =>
        {
            entity.ToTable("Organization");

            entity.HasIndex(e => e.Code, "UQ_CodeOrganization").IsUnique();

            entity.Property(e => e.Address).HasMaxLength(256);
            entity.Property(e => e.Code).HasMaxLength(256);
            entity.Property(e => e.Fax).HasMaxLength(256);
            entity.Property(e => e.Phone).HasMaxLength(256);
            entity.Property(e => e.Title).HasMaxLength(256);

            entity.HasOne(d => d.OrganizationType).WithMany(p => p.Organizations)
                .HasForeignKey(d => d.OrganizationTypeId)
                .HasConstraintName("FK_Organization_OrganizationType");

            entity.HasOne(d => d.RegionNavigation).WithMany(p => p.Organizations)
                .HasForeignKey(d => d.Region)
                .HasConstraintName("FK_Organization_Parish");
        });

        modelBuilder.Entity<OrganizationDiscount>(entity =>
        {
            entity.ToTable("OrganizationDiscount");

            entity.Property(e => e.LetterExpiration).HasColumnType("datetime");
            entity.Property(e => e.LetterId).HasMaxLength(256);
            entity.Property(e => e.LetterIssuanceDate).HasColumnType("datetime");

            entity.HasOne(d => d.DiscountType).WithMany(p => p.OrganizationDiscounts)
                .HasForeignKey(d => d.DiscountTypeId)
                .HasConstraintName("FK_OrganizationDiscount_DiscountType");

            entity.HasOne(d => d.Organization).WithMany(p => p.OrganizationDiscounts)
                .HasForeignKey(d => d.OrganizationId)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_OrganizationDiscount_Organization");

            entity.HasOne(d => d.Place).WithMany(p => p.OrganizationDiscounts)
                .HasForeignKey(d => d.PlaceId)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_OrganizationDiscount_Place");
        });

        modelBuilder.Entity<OrganizationType>(entity =>
        {
            entity.ToTable("OrganizationType");

            entity.Property(e => e.Title).HasMaxLength(256);
        });

        modelBuilder.Entity<Parish>(entity =>
        {
            entity.HasKey(e => e.Id).HasFillFactor(80);

            entity.ToTable("Parish");

            entity.Property(e => e.District).HasMaxLength(256);
        });

        modelBuilder.Entity<Payment>(entity =>
        {
            entity.ToTable("Payment");

            entity.HasIndex(e => e.ComplexId, "IX_ComplexId");

            entity.HasIndex(e => new { e.PaymentDate, e.ComplexId, e.ClientId }, "IX_PaymentDate_ComplexId_ClientId");

            entity.HasIndex(e => e.TransactionId, "IX_TransactionId");

            entity.Property(e => e.IssueTracking).HasMaxLength(256);
            entity.Property(e => e.PaymentDate).HasColumnType("datetime");

            entity.HasOne(d => d.PaymentType).WithMany(p => p.Payments)
                .HasForeignKey(d => d.PaymentTypeId)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_Payment_PaymentType");

            entity.HasOne(d => d.Transaction).WithMany(p => p.Payments)
                .HasForeignKey(d => d.TransactionId)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_Payment_Transaction");
        });

        modelBuilder.Entity<PaymentType>(entity =>
        {
            entity.ToTable("PaymentType");

            entity.Property(e => e.Description).HasMaxLength(256);
            entity.Property(e => e.Title).HasMaxLength(256);
        });

        modelBuilder.Entity<Person>(entity =>
        {
            entity.ToTable("Person");

            entity.Property(e => e.BirthDate).HasColumnType("datetime");
            entity.Property(e => e.FirstName).HasMaxLength(256);
            entity.Property(e => e.IsPlayer).HasDefaultValue(false);
            entity.Property(e => e.LastName).HasMaxLength(256);
            entity.Property(e => e.MobilePhone).HasMaxLength(256);
            entity.Property(e => e.NationalCode).HasMaxLength(256);

            entity.HasOne(d => d.Area).WithMany(p => p.People)
                .HasForeignKey(d => d.AreaId)
                .HasConstraintName("FK_Person_Area");

            entity.HasOne(d => d.GenderNavigation).WithMany(p => p.PersonGenderNavigations)
                .HasForeignKey(d => d.Gender)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_Person_Gender");

            entity.HasOne(d => d.TypeNavigation).WithMany(p => p.PersonTypeNavigations)
                .HasForeignKey(d => d.Type)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_Person_Type");
        });

        modelBuilder.Entity<PersonAttachment>(entity =>
        {
            entity.HasKey(e => e.Id).HasName("PK_PlayerAttachment");

            entity.ToTable("PersonAttachment");

            entity.Property(e => e.UploadDate).HasColumnType("datetime");

            entity.HasOne(d => d.Attachment).WithMany(p => p.PersonAttachments)
                .HasForeignKey(d => d.AttachmentId)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_PlayerAttachment_Attachment");

            entity.HasOne(d => d.AttachmentType).WithMany(p => p.PersonAttachments)
                .HasForeignKey(d => d.AttachmentTypeId)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_PersonAttachment_EnumerableValue");

            entity.HasOne(d => d.Person).WithMany(p => p.PersonAttachments)
                .HasForeignKey(d => d.PersonId)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_PlayerAttachment_Person");
        });

        modelBuilder.Entity<Place>(entity =>
        {
            entity.HasKey(e => e.Id).HasName("PK_Table_1");

            entity.ToTable("Place");

            entity.Property(e => e.Ip).HasMaxLength(256);
            entity.Property(e => e.Title).HasMaxLength(256);

            entity.HasOne(d => d.Complex).WithMany(p => p.Places)
                .HasForeignKey(d => d.ComplexId)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_Place_Complex");

            entity.HasOne(d => d.TypeNavigation).WithMany(p => p.Places)
                .HasForeignKey(d => d.Type)
                .HasConstraintName("FK_Place_EnumerableValue");
        });

        modelBuilder.Entity<PlaceRental>(entity =>
        {
            entity.ToTable("PlaceRental");

            entity.Property(e => e.ContractDate).HasColumnType("datetime");
            entity.Property(e => e.ContractNumber).HasMaxLength(256);
            entity.Property(e => e.Field).HasMaxLength(256);
            entity.Property(e => e.FinishDate).HasColumnType("datetime");
            entity.Property(e => e.Post).HasMaxLength(256);
            entity.Property(e => e.RentAmount).HasColumnType("decimal(18, 2)");
            entity.Property(e => e.StartDate).HasColumnType("datetime");

            entity.HasOne(d => d.Athlete).WithMany(p => p.PlaceRentals)
                .HasForeignKey(d => d.AthleteId)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_PlaceRental_Athlete");

            entity.HasOne(d => d.Place).WithMany(p => p.PlaceRentals)
                .HasForeignKey(d => d.PlaceId)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_PlaceRental_Place");

            entity.HasOne(d => d.PlaceTimeTable).WithMany(p => p.PlaceRentals)
                .HasForeignKey(d => d.PlaceTimeTableId)
                .HasConstraintName("FK_PlaceRental_PlaceTimeTable");

            entity.HasOne(d => d.Transaction).WithMany(p => p.PlaceRentals)
                .HasForeignKey(d => d.TransactionId)
                .HasConstraintName("FK_PlaceRental_Transaction");

            entity.HasOne(d => d.User).WithMany(p => p.PlaceRentals)
                .HasForeignKey(d => d.UserId)
                .HasConstraintName("FK_PlaceRental_User");
        });

        modelBuilder.Entity<PlaceReservation>(entity =>
        {
            entity.ToTable("PlaceReservation");

            entity.Property(e => e.ExpirationDate).HasColumnType("datetime");
            entity.Property(e => e.RegistrationDate).HasColumnType("datetime");
            entity.Property(e => e.ReserveDate).HasColumnType("datetime");

            entity.HasOne(d => d.OrganizationDiscount).WithMany(p => p.PlaceReservations)
                .HasForeignKey(d => d.OrganizationDiscountId)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_PlaceReservation_OrganizationDiscount");

            entity.HasOne(d => d.Place).WithMany(p => p.PlaceReservations)
                .HasForeignKey(d => d.PlaceId)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_PlaceReservation_Place");

            entity.HasOne(d => d.PlaceTimeTable).WithMany(p => p.PlaceReservations)
                .HasForeignKey(d => d.PlaceTimeTableId)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_PlaceReservation_PlaceTimeTable");
        });

        modelBuilder.Entity<PlaceTableTemp>(entity =>
        {
            entity.ToTable("PlaceTableTemp");

            entity.Property(e => e.Aid)
                .HasMaxLength(50)
                .HasColumnName("AId");
            entity.Property(e => e.Ncode)
                .HasMaxLength(50)
                .HasColumnName("NCode");
        });

        modelBuilder.Entity<PlaceTimeTable>(entity =>
        {
            entity.ToTable("PlaceTimeTable");

            entity.HasOne(d => d.ClassDuration).WithMany(p => p.PlaceTimeTables)
                .HasForeignKey(d => d.ClassDurationId)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_PlaceTimeTable_ClassDuration");

            entity.HasOne(d => d.Place).WithMany(p => p.PlaceTimeTables)
                .HasForeignKey(d => d.PlaceId)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_PlaceTimeTable_Place");
        });

        modelBuilder.Entity<Placetariff>(entity =>
        {
            entity.ToTable("Placetariff");

            entity.HasOne(d => d.Place).WithMany(p => p.Placetariffs)
                .HasForeignKey(d => d.PlaceId)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_Placetariff_Place");
        });

        modelBuilder.Entity<Player>(entity =>
        {
            entity.ToTable("Player");

            entity.Property(e => e.HasNoBackgroundDisease).HasDefaultValue(true);
            entity.Property(e => e.IsNotChampion).HasDefaultValue(true);
            entity.Property(e => e.Weight).HasColumnName("weight");

            entity.HasOne(d => d.Person).WithMany(p => p.Players)
                .HasForeignKey(d => d.PersonId)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_Player_Person");

            entity.HasOne(d => d.Tournament).WithMany(p => p.Players)
                .HasForeignKey(d => d.TournamentId)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_Player_Tournament");
        });

        modelBuilder.Entity<PlayerCompetition>(entity =>
        {
            entity.HasKey(e => e.Id).HasName("PK_TempPlayer");

            entity.ToTable("PlayerCompetition");

            entity.HasOne(d => d.FieldInformation).WithMany(p => p.PlayerCompetitions)
                .HasForeignKey(d => d.FieldInformationId)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_TempPlayer_FieldInformation");

            entity.HasOne(d => d.Player).WithMany(p => p.PlayerCompetitions)
                .HasForeignKey(d => d.PlayerId)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_TempPlayer_Player");
        });

        modelBuilder.Entity<PlayerTeam>(entity =>
        {
            entity.ToTable("PlayerTeam");

            entity.HasOne(d => d.Player).WithMany(p => p.PlayerTeams)
                .HasForeignKey(d => d.PlayerId)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_PlayerTeam_Player");

            entity.HasOne(d => d.Team).WithMany(p => p.PlayerTeams)
                .HasForeignKey(d => d.TeamId)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_PlayerTeam_Team");
        });

        modelBuilder.Entity<PosPayment>(entity =>
        {
            entity.ToTable("PosPayment");

            entity.Property(e => e.CarId).HasMaxLength(256);
            entity.Property(e => e.PayDate).HasColumnType("datetime");
            entity.Property(e => e.PosIp).HasMaxLength(256);
            entity.Property(e => e.PosSerialNumber).HasMaxLength(256);
            entity.Property(e => e.Rrn).HasMaxLength(256);
        });

        modelBuilder.Entity<PosPaymentLog>(entity =>
        {
            entity.ToTable("PosPaymentLog");

            entity.Property(e => e.PayDate).HasColumnType("datetime");
            entity.Property(e => e.PosSerialNumber).HasMaxLength(256);
            entity.Property(e => e.Rrn).HasMaxLength(256);
        });

        modelBuilder.Entity<Referee>(entity =>
        {
            entity.HasKey(e => e.Id).HasName("PK_Refree");

            entity.ToTable("Referee");

            entity.HasOne(d => d.Person).WithMany(p => p.Referees)
                .HasForeignKey(d => d.PersonId)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_Referee_Person");

            entity.HasOne(d => d.PositionNavigation).WithMany(p => p.Referees)
                .HasForeignKey(d => d.Position)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_Referee_EnumerableValue");

            entity.HasOne(d => d.Tournament).WithMany(p => p.Referees)
                .HasForeignKey(d => d.TournamentId)
                .HasConstraintName("FK_Referee_Tournament");

            entity.HasOne(d => d.User).WithMany(p => p.Referees)
                .HasForeignKey(d => d.UserId)
                .HasConstraintName("FK_Refree_User");
        });

        modelBuilder.Entity<Region>(entity =>
        {
            entity.ToTable("Region");

            entity.Property(e => e.Title).HasMaxLength(256);
        });

        modelBuilder.Entity<ReservationLog>(entity =>
        {
            entity.HasKey(e => e.Id).HasName("PK_DailySaleLog");

            entity.ToTable("ReservationLog");

            entity.Property(e => e.ClientIp).HasMaxLength(256);
            entity.Property(e => e.LogDate).HasColumnType("datetime");
            entity.Property(e => e.TaskName).HasMaxLength(256);
        });

        modelBuilder.Entity<ReservationView>(entity =>
        {
            entity
                .HasNoKey()
                .ToView("ReservationView");

            entity.Property(e => e.ComplexTitle).HasMaxLength(256);
            entity.Property(e => e.ConfirmationDate).HasColumnType("datetime");
            entity.Property(e => e.Mobile).HasMaxLength(256);
            entity.Property(e => e.ReferenceCode).HasMaxLength(256);
            entity.Property(e => e.RegisterDate).HasColumnType("datetime");
            entity.Property(e => e.StatusTitle).HasMaxLength(250);
            entity.Property(e => e.StoreTitle).HasMaxLength(256);
            entity.Property(e => e.TransactionId).HasMaxLength(256);
            entity.Property(e => e.WalletTrackingId).HasMaxLength(256);
        });

        modelBuilder.Entity<RetiermentCard>(entity =>
        {
            entity
                .HasNoKey()
                .ToTable("RetiermentCard");

            entity.Property(e => e.LastName).HasMaxLength(255);
            entity.Property(e => e.Name).HasMaxLength(255);
            entity.Property(e => e.NationalCode).HasMaxLength(255);
        });

        modelBuilder.Entity<Schadule>(entity =>
        {
            entity.ToTable("Schadule");

            entity.HasIndex(e => new { e.Month, e.PlaceId, e.Year }, "IX_Schadule")
                .IsUnique()
                .HasFillFactor(80);

            entity.HasOne(d => d.MonthNavigation).WithMany(p => p.Schadules)
                .HasForeignKey(d => d.Month)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_Schadule_EnumerableValue");

            entity.HasOne(d => d.Place).WithMany(p => p.Schadules)
                .HasForeignKey(d => d.PlaceId)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_Schadule_Place");
        });

        modelBuilder.Entity<Service>(entity =>
        {
            entity.HasKey(e => e.Id).HasFillFactor(80);

            entity.ToTable("Service");

            entity.HasOne(d => d.Complex).WithMany(p => p.Services)
                .HasForeignKey(d => d.ComplexId)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_Service_Complex");

            entity.HasOne(d => d.Course).WithMany(p => p.Services)
                .HasForeignKey(d => d.CourseId)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_Service_Course");
        });

        modelBuilder.Entity<ServiceCallLog>(entity =>
        {
            entity.ToTable("ServiceCallLog");

            entity.Property(e => e.ClientIp).HasMaxLength(256);
            entity.Property(e => e.LogDate).HasColumnType("datetime");
            entity.Property(e => e.ServiceName).HasMaxLength(256);
            entity.Property(e => e.Username).HasMaxLength(256);
        });

        modelBuilder.Entity<ServiceEntityLog>(entity =>
        {
            entity.ToTable("ServiceEntityLog");

            entity.Property(e => e.Date).HasColumnType("datetime");
            entity.Property(e => e.EntityName).HasMaxLength(256);
        });

        modelBuilder.Entity<Session>(entity =>
        {
            entity.ToTable("Session");

            entity.HasIndex(e => new { e.ClassId, e.FinishTime, e.StartTime }, "IX_ClassId_FinishTime_StartTime");

            entity.HasIndex(e => e.FinishTime, "IX_FinishTime");

            entity.Property(e => e.FinishTime).HasColumnType("datetime");
            entity.Property(e => e.StartTime).HasColumnType("datetime");

            entity.HasOne(d => d.Class).WithMany(p => p.Sessions)
                .HasForeignKey(d => d.ClassId)
                .HasConstraintName("FK_Session_Class");
        });

        modelBuilder.Entity<SiteMap>(entity =>
        {
            entity.ToTable("SiteMap");

            entity.Property(e => e.Arguments).HasMaxLength(256);
            entity.Property(e => e.ControlKey).HasMaxLength(256);
            entity.Property(e => e.IsInMenu).HasDefaultValue(true);
            entity.Property(e => e.Title).HasMaxLength(256);
        });

        modelBuilder.Entity<SmsHistory>(entity =>
        {
            entity.ToTable("SmsHistory");

            entity.Property(e => e.CellPhone).HasMaxLength(256);
            entity.Property(e => e.Date).HasColumnType("datetime");
        });

        modelBuilder.Entity<SportBankTransaction>(entity =>
        {
            entity
                .HasNoKey()
                .ToView("SportBankTransaction");

            entity.Property(e => e.Id).ValueGeneratedOnAdd();
            entity.Property(e => e.PayaTraceNo)
                .HasMaxLength(50)
                .IsUnicode(false)
                .HasColumnName("PayaTraceNO");
            entity.Property(e => e.ReconcilDate)
                .HasMaxLength(50)
                .IsUnicode(false);
            entity.Property(e => e.Rrn)
                .HasMaxLength(50)
                .IsUnicode(false)
                .HasColumnName("RRN");
            entity.Property(e => e.TerminalNo)
                .HasMaxLength(50)
                .IsUnicode(false)
                .HasColumnName("TerminalNO");
            entity.Property(e => e.TransAmount)
                .HasMaxLength(50)
                .IsUnicode(false);
            entity.Property(e => e.TransDate)
                .HasMaxLength(50)
                .IsUnicode(false);
        });

        modelBuilder.Entity<SportBankTransactionTable>(entity =>
        {
            entity.ToTable("SportBankTransactionTable");

            entity.Property(e => e.PayaTraceNo)
                .HasMaxLength(50)
                .IsUnicode(false)
                .HasColumnName("PayaTraceNO");
            entity.Property(e => e.ReconcilDate)
                .HasMaxLength(50)
                .IsUnicode(false);
            entity.Property(e => e.Rrn)
                .HasMaxLength(50)
                .IsUnicode(false)
                .HasColumnName("RRN");
            entity.Property(e => e.TerminalNo)
                .HasMaxLength(50)
                .IsUnicode(false)
                .HasColumnName("TerminalNO");
            entity.Property(e => e.TransAmount)
                .HasMaxLength(50)
                .IsUnicode(false);
            entity.Property(e => e.TransDate)
                .HasMaxLength(50)
                .IsUnicode(false);
        });

        modelBuilder.Entity<SportBankTransactionTableOld>(entity =>
        {
            entity.HasKey(e => e.Id).HasName("PK_SportBankTransaction");

            entity.ToTable("SportBankTransactionTableOld");

            entity.Property(e => e.شمارهترمینال)
                .HasMaxLength(50)
                .HasColumnName("شماره ترمینال");
            entity.Property(e => e.شمارهمرجعبانک)
                .HasMaxLength(50)
                .HasColumnName("شماره مرجع بانک");
            entity.Property(e => e.شناسهواریزهرمجموعه)
                .HasMaxLength(50)
                .HasColumnName("شناسه واریز هر مجموعه");
            entity.Property(e => e.مبلغ).HasMaxLength(50);
        });

        modelBuilder.Entity<Store>(entity =>
        {
            entity.ToTable("Store");

            entity.Property(e => e.DomainIp).HasMaxLength(256);
            entity.Property(e => e.Title).HasMaxLength(256);
        });

        modelBuilder.Entity<Team>(entity =>
        {
            entity.ToTable("Team");

            entity.Property(e => e.TeamName).HasMaxLength(256);

            entity.HasOne(d => d.Area).WithMany(p => p.Teams)
                .HasForeignKey(d => d.AreaId)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_Team_Area");

            entity.HasOne(d => d.Coach).WithMany(p => p.Teams)
                .HasForeignKey(d => d.CoachId)
                .HasConstraintName("FK_Team_Competition");

            entity.HasOne(d => d.FieldInformation).WithMany(p => p.Teams)
                .HasForeignKey(d => d.FieldInformationId)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_FieldInformation_Team");

            entity.HasOne(d => d.Manager).WithMany(p => p.Teams)
                .HasForeignKey(d => d.ManagerId)
                .HasConstraintName("FK_Team_Manager");

            entity.HasOne(d => d.StatusNavigation).WithMany(p => p.TeamStatusNavigations)
                .HasForeignKey(d => d.Status)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_Team_EnumerableValue");

            entity.HasOne(d => d.TeamLevelNavigation).WithMany(p => p.TeamTeamLevelNavigations)
                .HasForeignKey(d => d.TeamLevel)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_Team_TeamLevel");

            entity.HasOne(d => d.Tournament).WithMany(p => p.Teams)
                .HasForeignKey(d => d.TournamentId)
                .HasConstraintName("FK_Team_Tournament");
        });

        modelBuilder.Entity<Ticket>(entity =>
        {
            entity.ToTable("Ticket");

            entity.HasIndex(e => e.ComplexId, "IX_ComplexId");

            entity.HasIndex(e => e.TicketDate, "IX_TicketDate");

            entity.HasIndex(e => new { e.TicketDate, e.ClientId, e.ComplexId }, "IX_TicketDate_ClientId_ComplexId");

            entity.Property(e => e.CancelationDate).HasColumnType("datetime");
            entity.Property(e => e.IsPrinted).HasDefaultValue(false);
            entity.Property(e => e.TicketDate).HasColumnType("datetime");
            entity.Property(e => e.TicketGuid).HasMaxLength(256);

            entity.HasOne(d => d.Class).WithMany(p => p.Tickets)
                .HasForeignKey(d => d.ClassId)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_Ticket_Class");

            entity.HasOne(d => d.Complex).WithMany(p => p.Tickets)
                .HasForeignKey(d => d.ComplexId)
                .HasConstraintName("FK_Ticket_Complex");

            entity.HasOne(d => d.Session).WithMany(p => p.Tickets)
                .HasForeignKey(d => d.SessionId)
                .HasConstraintName("FK_Ticket_Session");

            entity.HasOne(d => d.Transaction).WithMany(p => p.Tickets)
                .HasForeignKey(d => d.TransactionId)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_Ticket_Transaction");
        });

        modelBuilder.Entity<TicketReservation>(entity =>
        {
            entity.ToTable("TicketReservation");

            entity.Property(e => e.ConfirmationDate).HasColumnType("datetime");
            entity.Property(e => e.Mobile).HasMaxLength(256);
            entity.Property(e => e.ReferenceCode).HasMaxLength(256);
            entity.Property(e => e.RegisterDate).HasColumnType("datetime");
            entity.Property(e => e.TransactionId).HasMaxLength(256);
            entity.Property(e => e.WalletTrackingId).HasMaxLength(256);

            entity.HasOne(d => d.Complex).WithMany(p => p.TicketReservations)
                .HasForeignKey(d => d.ComplexId)
                .HasConstraintName("FK_TicketReservation_Complex");

            entity.HasOne(d => d.Session).WithMany(p => p.TicketReservations)
                .HasForeignKey(d => d.SessionId)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_TicketReservation_Session");

            entity.HasOne(d => d.StatusNavigation).WithMany(p => p.TicketReservations)
                .HasForeignKey(d => d.Status)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_TicketReservation_EnumerableValue");

            entity.HasOne(d => d.Store).WithMany(p => p.TicketReservations)
                .HasForeignKey(d => d.StoreId)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_TicketReservation_Store");

            entity.HasOne(d => d.Ticket).WithMany(p => p.TicketReservations)
                .HasForeignKey(d => d.TicketId)
                .HasConstraintName("FK_TicketReservation_Ticket");
        });

        modelBuilder.Entity<Tournament>(entity =>
        {
            entity.ToTable("Tournament");

            entity.Property(e => e.FinishDate).HasColumnType("datetime");
            entity.Property(e => e.Name).HasMaxLength(256);
            entity.Property(e => e.StartDate).HasColumnType("datetime");
        });

        modelBuilder.Entity<TournamentDetail>(entity =>
        {
            entity.ToTable("TournamentDetail");

            entity.HasOne(d => d.Area).WithMany(p => p.TournamentDetails)
                .HasForeignKey(d => d.AreaId)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_TournamentDetail_Area");

            entity.HasOne(d => d.Tournament).WithMany(p => p.TournamentDetails)
                .HasForeignKey(d => d.TournamentId)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_TournamentDetail_Tournament");

            entity.HasOne(d => d.TournamentLevelNavigation).WithMany(p => p.TournamentDetails)
                .HasForeignKey(d => d.TournamentLevel)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_TournamentDetail_EnumerableValue");
        });

        modelBuilder.Entity<TournamentTeam>(entity =>
        {
            entity.ToTable("TournamentTeam");

            entity.Property(e => e.Ranking).HasMaxLength(256);

            entity.HasOne(d => d.Team).WithMany(p => p.TournamentTeams)
                .HasForeignKey(d => d.TeamId)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_TournamentTeam_Team");

            entity.HasOne(d => d.TournamentDetail).WithMany(p => p.TournamentTeams)
                .HasForeignKey(d => d.TournamentDetailId)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_TournamentTeam_TournamentDetail");
        });

        modelBuilder.Entity<Transaction>(entity =>
        {
            entity.HasKey(e => e.Id).HasName("PK_Account");

            entity.ToTable("Transaction");

            entity.HasIndex(e => new { e.ComplexId, e.ClientId }, "IX_ComplexId_ClientId");

            entity.HasIndex(e => new { e.TransactionDate, e.ComplexId, e.ClientId }, "IX_TransactionDate_ComplexId_ClientId");

            entity.Property(e => e.TransactionDate).HasColumnType("datetime");

            entity.HasOne(d => d.Store).WithMany(p => p.Transactions)
                .HasForeignKey(d => d.StoreId)
                .HasConstraintName("FK_Transaction_Store");

            entity.HasOne(d => d.TransactionTypeNavigation).WithMany(p => p.Transactions)
                .HasForeignKey(d => d.TransactionType)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_Transaction_EnumerableValue");
        });

        modelBuilder.Entity<User>(entity =>
        {
            entity.ToTable("User");

            entity.HasIndex(e => e.Username, "IX_Username")
                .IsUnique()
                .HasFillFactor(80);

            entity.Property(e => e.CellPhone).HasMaxLength(256);
            entity.Property(e => e.FirstName).HasMaxLength(256);
            entity.Property(e => e.Fullname).HasMaxLength(256);
            entity.Property(e => e.LastName).HasMaxLength(256);
            entity.Property(e => e.MailAddress).HasMaxLength(256);
            entity.Property(e => e.NationalId).HasMaxLength(256);
            entity.Property(e => e.Password).HasMaxLength(256);
            entity.Property(e => e.PersonnelCode).HasMaxLength(256);
            entity.Property(e => e.Username).HasMaxLength(256);

            entity.HasOne(d => d.Photo).WithMany(p => p.Users)
                .HasForeignKey(d => d.PhotoId)
                .HasConstraintName("FK_User_Attachment");
        });

        modelBuilder.Entity<UserFieldDefinition>(entity =>
        {
            entity.ToTable("UserFieldDefinition");

            entity.Property(e => e.Caption).HasMaxLength(256);
            entity.Property(e => e.EntityName).HasMaxLength(256);
            entity.Property(e => e.InputControl).HasMaxLength(256);
        });

        modelBuilder.Entity<UssdsportTransaction>(entity =>
        {
            entity
                .HasNoKey()
                .ToView("USSDSportTransaction");

            entity.Property(e => e.Amount)
                .HasMaxLength(10)
                .HasColumnName("amount");
            entity.Property(e => e.ComplexTitle).HasMaxLength(100);
            entity.Property(e => e.ComplexTitleCode).HasMaxLength(50);
            entity.Property(e => e.Date).HasColumnType("smalldatetime");
            entity.Property(e => e.Field).HasMaxLength(100);
            entity.Property(e => e.InvoiceNumber).HasMaxLength(50);
            entity.Property(e => e.Phone).HasMaxLength(12);
            entity.Property(e => e.ServiceType).HasMaxLength(10);
            entity.Property(e => e.TrackingCode).HasMaxLength(50);
        });

        modelBuilder.Entity<UssdsportTransactionTable>(entity =>
        {
            entity.ToTable("USSDSportTransactionTable");

            entity.Property(e => e.Id).ValueGeneratedNever();
            entity.Property(e => e.Amount)
                .HasMaxLength(10)
                .HasColumnName("amount");
            entity.Property(e => e.ComplexTitle).HasMaxLength(100);
            entity.Property(e => e.ComplexTitleCode).HasMaxLength(50);
            entity.Property(e => e.Date).HasColumnType("smalldatetime");
            entity.Property(e => e.Field).HasMaxLength(100);
            entity.Property(e => e.InvoiceNumber).HasMaxLength(50);
            entity.Property(e => e.Phone).HasMaxLength(12);
            entity.Property(e => e.ServiceType).HasMaxLength(10);
            entity.Property(e => e.TrackingCode).HasMaxLength(50);
        });

        modelBuilder.Entity<UssdsportTransactionTableOld>(entity =>
        {
            entity.HasKey(e => e.Id).HasName("PK_USSDSportTransaction");

            entity.ToTable("USSDSportTransactionTableOld");

            entity.Property(e => e.AdrianTrackingCod)
                .HasMaxLength(50)
                .HasColumnName("Adrian TrackingCod");
            entity.Property(e => e.RrnFromPsp)
                .HasMaxLength(50)
                .HasColumnName("RRN(From PSP)");
            entity.Property(e => e.TerminalNumber)
                .HasMaxLength(10)
                .HasColumnName("Terminal Number");
            entity.Property(e => e.تاریختراکنش)
                .HasColumnType("smalldatetime")
                .HasColumnName("تاریخ تراکنش");
            entity.Property(e => e.تعدادافراد).HasColumnName("تعداد افراد");
            entity.Property(e => e.رشتهورزشی)
                .HasMaxLength(100)
                .HasColumnName("رشته ورزشی");
            entity.Property(e => e.شمارهتلفنخریدار)
                .HasMaxLength(12)
                .HasColumnName("شماره تلفن خریدار");
            entity.Property(e => e.مبلغبهازایهرنفر).HasColumnName("مبلغ به ازای هر نفر");
            entity.Property(e => e.مبلغکل)
                .HasMaxLength(10)
                .HasColumnName("مبلغ کل");
            entity.Property(e => e.ناممجموعهورزشی)
                .HasMaxLength(100)
                .HasColumnName("نام مجموعه ورزشی");
            entity.Property(e => e.وضعیترزرو).HasColumnName("وضعیت رزرو");
            entity.Property(e => e.وضعیتپرداخت).HasColumnName("وضعیت پرداخت");
            entity.Property(e => e.وضعیتکانفرم).HasColumnName("وضعیت کانفرم");
            entity.Property(e => e.وضعیتکلی).HasColumnName("وضعیت کلی");
        });

        modelBuilder.Entity<ViewComplexGeneralReport>(entity =>
        {
            entity
                .HasNoKey()
                .ToView("View_ComplexGeneralReport");

            entity.Property(e => e.ActivityTitle).HasMaxLength(250);
            entity.Property(e => e.CodePrefix).HasMaxLength(256);
            entity.Property(e => e.ComplexTypeTitle).HasMaxLength(250);
            entity.Property(e => e.DependencyTitle).HasMaxLength(250);
            entity.Property(e => e.District).HasMaxLength(256);
            entity.Property(e => e.FinancialManagerFullname).HasMaxLength(256);
            entity.Property(e => e.FinancialManagerNationalId).HasMaxLength(256);
            entity.Property(e => e.FullName).HasMaxLength(256);
            entity.Property(e => e.GenderTitle).HasMaxLength(250);
            entity.Property(e => e.Ip).HasMaxLength(256);
            entity.Property(e => e.LastConnectionDate).HasColumnType("datetime");
            entity.Property(e => e.NationalId).HasMaxLength(256);
            entity.Property(e => e.Phone).HasMaxLength(256);
            entity.Property(e => e.PostalCode).HasMaxLength(256);
            entity.Property(e => e.Title).HasMaxLength(256);
            entity.Property(e => e.UsageTitle).HasMaxLength(250);
        });

        modelBuilder.Entity<ViewFinancialReport>(entity =>
        {
            entity
                .HasNoKey()
                .ToView("View_FinancialReport");

            entity.Property(e => e.ComplexTitle).HasMaxLength(256);
            entity.Property(e => e.Title).HasMaxLength(250);
            entity.Property(e => e.TransactionDate).HasColumnType("datetime");
        });

        modelBuilder.Entity<WalletPayment>(entity =>
        {
            entity.ToTable("WalletPayment");

            entity.Property(e => e.CellPhone).HasMaxLength(256);
            entity.Property(e => e.PayDate).HasColumnType("datetime");
            entity.Property(e => e.Rrn).HasMaxLength(256);
            entity.Property(e => e.Stan).HasMaxLength(256);

            entity.HasOne(d => d.Class).WithMany(p => p.WalletPayments)
                .HasForeignKey(d => d.ClassId)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_WalletPayment_Class");

            entity.HasOne(d => d.Complex).WithMany(p => p.WalletPayments)
                .HasForeignKey(d => d.ComplexId)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_WalletPayment_Complex");

            entity.HasOne(d => d.StatusNavigation).WithMany(p => p.WalletPayments)
                .HasForeignKey(d => d.Status)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_WalletPayment_EnumerableValue");

            entity.HasOne(d => d.Transaction).WithMany(p => p.WalletPayments)
                .HasForeignKey(d => d.TransactionId)
                .HasConstraintName("FK_WalletPayment_Transaction");
        });

        modelBuilder.Entity<WalletPaymentLog>(entity =>
        {
            entity.ToTable("WalletPaymentLog");

            entity.Property(e => e.CellPhone).HasMaxLength(256);
            entity.Property(e => e.PayDate).HasColumnType("datetime");
            entity.Property(e => e.Rrn).HasMaxLength(256);
            entity.Property(e => e.Stan).HasMaxLength(256);

            entity.HasOne(d => d.Class).WithMany(p => p.WalletPaymentLogs)
                .HasForeignKey(d => d.ClassId)
                .HasConstraintName("FK_WalletPaymentLog_Class");

            entity.HasOne(d => d.Complex).WithMany(p => p.WalletPaymentLogs)
                .HasForeignKey(d => d.ComplexId)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_WalletPaymentLog_Complex");

            entity.HasOne(d => d.StatusNavigation).WithMany(p => p.WalletPaymentLogs)
                .HasForeignKey(d => d.Status)
                .HasConstraintName("FK_WalletPaymentLog_EnumerableValue");

            entity.HasOne(d => d.Transaction).WithMany(p => p.WalletPaymentLogs)
                .HasForeignKey(d => d.TransactionId)
                .HasConstraintName("FK_WalletPaymentLog_Transaction");
        });

        modelBuilder.Entity<WorkingHour>(entity =>
        {
            entity.HasKey(e => e.Id)
                .HasName("PK_WorkingHours")
                .HasFillFactor(80);

            entity.ToTable("WorkingHour");

            entity.HasOne(d => d.Complex).WithMany(p => p.WorkingHours)
                .HasForeignKey(d => d.ComplexId)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_WorkingHour_Complex");

            entity.HasOne(d => d.DayOfWeekNavigation).WithMany(p => p.WorkingHours)
                .HasForeignKey(d => d.DayOfWeek)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_WorkingHours_EnumerableValue");
        });

        OnModelCreatingPartial(modelBuilder);
    }

    partial void OnModelCreatingPartial(ModelBuilder modelBuilder);
}

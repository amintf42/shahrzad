using System;
using System.Collections.Generic;

namespace SportOnline.Server.Models;

public partial class Transaction
{
    public long Id { get; set; }

    public double TotalAmount { get; set; }

    public double PayAmount { get; set; }

    public double DiscountAmount { get; set; }

    public long TransactionType { get; set; }

    public bool IsDefrayed { get; set; }

    public DateTime TransactionDate { get; set; }

    public long? ComplexId { get; set; }

    public long? ClientId { get; set; }

    public long? StoreId { get; set; }

    public virtual ICollection<AthleteClass> AthleteClasses { get; set; } = new List<AthleteClass>();

    public virtual ICollection<Card> Cards { get; set; } = new List<Card>();

    public virtual ICollection<CreditCharge> CreditCharges { get; set; } = new List<CreditCharge>();

    public virtual ICollection<Discount> Discounts { get; set; } = new List<Discount>();

    public virtual ICollection<ElectronicPaymentLog> ElectronicPaymentLogs { get; set; } = new List<ElectronicPaymentLog>();

    public virtual ICollection<ElectronicPayment> ElectronicPayments { get; set; } = new List<ElectronicPayment>();

    public virtual ICollection<GiveBackMoney> GiveBackMoneys { get; set; } = new List<GiveBackMoney>();

    public virtual ICollection<Payment> Payments { get; set; } = new List<Payment>();

    public virtual ICollection<PlaceRental> PlaceRentals { get; set; } = new List<PlaceRental>();

    public virtual Store? Store { get; set; }

    public virtual ICollection<Ticket> Tickets { get; set; } = new List<Ticket>();

    public virtual EnumerableValue TransactionTypeNavigation { get; set; } = null!;

    public virtual ICollection<WalletPaymentLog> WalletPaymentLogs { get; set; } = new List<WalletPaymentLog>();

    public virtual ICollection<WalletPayment> WalletPayments { get; set; } = new List<WalletPayment>();
}

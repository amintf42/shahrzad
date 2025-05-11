using System.Runtime.Serialization;

namespace sportOnline.InfraStructure
{
    public class Token
    {
        public string access_token { get; set; }
        public long? expires_in { get; set; }
        public string token_type { get; set; }
        public string scope { get; set; }
    }
    public class ComplexModel
    {
        public string Activity { get; set; }
        public string Address { get; set; }
        public string ComplexType { get; set; }
        public long Id { get; set; }
        public string Location { get; set; }
        public string Phone { get; set; }
        public long Region { get; set; }
        public string Title { get; set; }
        public string Usage { get; set; }
    }
    public class TicketModel
    {
        public string? ComplexTitle { get; set; }
        public DateTime? ConfirmationDate { get; set; }
        public long? FieldId { get; set; }
        public string? FieldTitle { get; set; }
        public long? Count { get; set; }
        public DateTime? FinishTime { get; set; }
        public DateTime? StartTime { get; set; }
        public float? PayAmount { get; set; }
        public long? TicketId { get; set; }
        public DateTime? PurchDate { get; set; }
        public string? TicketDatePersian { get; set; }
    }
    public class ComplexAssets
    {
        public long ComplexId { get; set; }

        public string Description { get; set; }

        public long Id { get; set; }

        public string Title { get; set; }

        public string TypeTitle { get; set; }

        public string Accessories { get; set; }
    }
    public class ComplexAssetsResult
    {
        public ComplexAssets[] Complex { get; set; }

        public object Errors { get; set; }
    }
    public class ComplexByIdResponse
    {
        public ComplexModel Complex { get; set; }
        public object Errors { get; set; }
    }
    public class ComplexResponse
    {
        public List<ComplexModel> Complex { get; set; }
        public object Errors { get; set; }
    }
    public class TicketListResponse
    {
        public List<TicketModel> Results { get; set; }
        public object Errors { get; set; }
    }
    public class MessageResponse
    {
        public List<MessageResult> Message { get; set; }
        public object Errors { get; set; }
    }
    public class MessageResult
    {
        public long Id { get; set; }

        public string Sender { get; set; }

        public string Title { get; set; }

        public string Description { get; set; }

        public DateTime FromDate { get; set; }

        public DateTime ToDate { get; set; }
        public long? ComplexId { get; set; }
        public long? TicketReservationId { get; set; }
    }
    public class CoursDetaileResultView
    {
        public List<CoursDetaile> Courses { get; set; }
        public object Errors { get; set; }
    }

    public class TicketResult
    {
        [DataMember]
        public long FieldId { get; set; }
        [DataMember]
        public string FieldTitle { get; set; }
        [DataMember]
        public DateTime StartTime { get; set; }
        [DataMember]
        public DateTime FinishTime { get; set; }
        [DataMember]
        public DateTime? PurchDate { get; set; }
        [DataMember]
        public long TicketId { get; set; }
        [DataMember]
        public long Count { get; set; }
        [DataMember]
        public double PayAmount { get; set; }
        [DataMember]
        public string ComplexTitle { get; set; }
        [DataMember]
        public DateTime? ConfirmationDate { get; set; }
    }

    public class CoursDetaile
    {
        public long ComplexId { get; set; }
        public long CourseId { get; set; }
        public string GenderTitle { get; set; }
        public long Gender { get; set; }
        public string TypeTitle { get; set; }
        public long Type { get; set; }
        public string LevelTitle { get; set; }
        public long? CourseLevel { get; set; }
        public long FieldId { get; set; }
        public string Field { get; set; }
    }
    public class SessionDetailResultView
    {
        public List<SessionDetaile> Sessions { get; set; }
        public object Errors { get; set; }
    }
    public class SessionDetaile
    {
        public long Id { get; set; }
        public long TypeId { get; set; }
        public DateTime StartTime { get; set; }
        public DateTime FinishTime { get; set; }
        public string Place { get; set; }
        public double Price { get; set; }
        public long? RemainingCapacity { get; set; }
        public string Gender { get; set; }
        public string Field { get; set; }
        public string FieldTendency { get; set; }
        public TimeSpan? UsageDuration { get; set; }
        public string? PersianStartDate { get; set; }
        public string? PersianFinishDate { get; set; }
        public string? PersianStartTime { get; set; }
        public string? PersianFinishTime { get; set; }
    }
    public class TicketReservationResultView
    {
        [DataMember]
        public TicketReservationResult Result { set; get; }
        [DataMember]
        public object Errors { get; set; }
    }
    public class ConfirmReservationResultView
    {
        [DataMember]
        public ConfirmReservationResult Result { set; get; }
        [DataMember]
        public List<ResultErrors> Errors { get; set; }
    }
    public class TicketResultView
    {
        [DataMember]
        public TicketResult Result { set; get; }
        [DataMember]
        public List<ResultErrors> Errors { get; set; }
    }
    public class ResultErrors
    {
        public int ErrorCode { get; set; }
        public string ErrorDesc { get; set; }
        public string InnerException { get; set; }
    }
    public class ConfirmReservationResult
    {
        [DataMember]
        public long TicketId { get; set; }
    }

    public class TicketReservationResult
    {
        [DataMember]
        public Guid TrackingCode { get; set; }
        [DataMember]
        public long InventoryId { get; set; }
        [DataMember]
        public long PayableAmount { get; set; }
        [DataMember]
        public long StoreAmount { get; set; }
        [DataMember]
        public long ReserveId { get; set; }
    }
    public class LandingPayParams
    {
        // public long? EntityId { get; set; }
        //public long TerminalId { get; set; }
        //public long MerchantId { get; set; }
        public long Amount { get; set; }
        public long SessionId { get; set; }
        public long ComplexId { get; set; }
        //public long BankCode { get; set; }
        //public string? Iban { get; set; }
        //public string? TransactionDescription { get; set; }
        //public string? CustomerId { get; set; }
        //public string? CustomeField { get; set; }
        //public string? PayerId { get; set; }
        //public string? RedirectUrl { get; set; }
        public string? Mobile { get; set; }
        public string? Email { get; set; }
        public string? NationalID { get; set; }
    }

    public class VerifyCentralPrams
    {
        public string? RefNum { get; set; }
        public string? Amount { get; set; }
        public string? InvoiceDate { get; set; }
        public string? EntityId { get; set; }
        public string? TransactionDescription { get; set; }
        public string? ResNum { get; set; }
        public string? Mobile { get; set; }
        public string? TerminalId { get; set; }
        public string? paymentId { get; set; }
        public string? BankCode { get; set; }
        public long ComplexId { get; set; }
    }


    //Purchase
    public class PurchaseParams
    {
        public string Mobile { get; set; } = null!;
        public long AmountAfterDiscount { get; set; }
        public long AmountBeforeDiscount { get; set; }

        public long SessionId { get; set; }
        public long ComplexId { get; set; }
    }

    public class PurchasedataList
    {
        public string ExternalDescription { get; set; } = null!;
        public string? CustomeField { get; set; }
        public long TerminalID { get; set; }
        public long CampaignID { get; set; }
        public long AmountAfterDiscount { get; set; }
        public long AmountBeforeDiscount { get; set; }
    }

    public class ResponseStatus
    {
        public int StatusCode { get; set; }
        public int MessageCode { get; set; }
        public string Message { get; set; }
        public string? InnerException { get; set; }
        public string? Param { get; set; }
        public string? Additional { get; set; }
        public string? Result { get; set; }
        public string Method { get; set; }
        public string? Ex { get; set; }
        public bool Translate { get; set; }
        public object? Extensions { get; set; }
    }

    public class TransactionResponse
    {
        public long EntityId { get; set; }
        public int TerminalID { get; set; }
        public int SwResult { get; set; }
        public long Rrn { get; set; }
        public int Stan { get; set; }
        public DateTime TransactionDate { get; set; }
        public List<ResponseStatus> ResponseStaus { get; set; } = new();
    }

    //Verify
    public class VerifyParams
    {
        public long AmountAfterDiscount { get; set; }
        public long Rrn { get; set; }
        public long Stan { get; set; }
        public string? Date { get; set; }
        public string Mobile { get; set; } = null!;

        public long SessionId { get; set; }
        public long ComplexId { get; set; }
    }
    public class VerifyResult
    {
        public decimal MerchantBalance { get; set; }
        public int SwResult { get; set; }
        public long Rrn { get; set; }
        public int Stan { get; set; }
        public DateTime TransactionDate { get; set; }
        public List<ResponseStatus> ResponseStaus { get; set; }
    }






}

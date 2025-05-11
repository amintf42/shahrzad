using Microsoft.AspNetCore.Mvc;
using sportOnline.Infrastructure;
using sportOnline.InfraStructure;
using sportOnline.InfraStructure.Utility;
using SportOnline.Infrastructure;
using SportOnline.Server.Models;
using System.Net;
using System.Net.Http.Headers;
using System.Text;
using System.Text.Json;
using System.Text.Json.Serialization;

namespace SportOnline.Server.Controllers
{
    [ApiController]
    public class PaymentController : BaseController
    {
        private readonly string _landingPayUrl = Utilities.GetValueFromConfiguration("PaymentConfig:LandingPay")!;
        private readonly string _purchaseURL = Utilities.GetValueFromConfiguration("Purchase:PurchaseURL")!;
        private readonly string _verifyURL = Utilities.GetValueFromConfiguration("Purchase:VerifyURL")!;
        private readonly string _balanceURL = Utilities.GetValueFromConfiguration("Purchase:BalanceURL")!;
        private readonly string _purchaseTerminalId = Utilities.GetValueFromConfiguration("Purchase:TerminalID")!;
        private readonly string _verifyCentralUrl = Utilities.GetValueFromConfiguration("PaymentConfig:VerifyCentral")!;
        private readonly string _redirectUrl = Utilities.GetValueFromConfiguration("PaymentConfig:RedirectUrl")!;
        private readonly string _iban = Utilities.GetValueFromConfiguration("PaymentConfig:Iban")!;
        private readonly string _bankCode = Utilities.GetValueFromConfiguration("PaymentConfig:BankCode")!;
        private readonly string _terminalId = Utilities.GetValueFromConfiguration("PaymentConfig:TerminalId")!;
        private readonly string _merchantId = Utilities.GetValueFromConfiguration("PaymentConfig:MerchantId")!;
        private readonly string _subSystemCode = Utilities.GetValueFromConfiguration("factorGenerator:SubSystemCode")!;
        private readonly string _systemCode = Utilities.GetValueFromConfiguration("factorGenerator:SystemCode")!;

        #region ElectronicPayment
        [HttpPost]
        [Route("[controller]/LandingPay")]
        public async Task<IActionResult> LandingPay([FromBody] LandingPayParams item)
        {
            long? sendToBank = Repository<EnumerableValue>.GetLast(i => i.EnumerableId == 44 && i.Value.Trim() == "1")?.Id; //ارسال به بانک
            long? failed = Repository<EnumerableValue>.GetLast(i => i.EnumerableId == 44 && i.Value.Trim() == "4")?.Id; //پرداخت ناموفق
            long? classId = Repository<Session>.GetItemById(item.SessionId)?.ClassId;
            var entityId = PaymentUtility.FactorGenerator();
            var electronicPayment = Repository<ElectronicPayment>.InsertItem(new ElectronicPayment { Price = item.Amount, CellPhone = item.Mobile, Status = sendToBank, PayDate = DateTime.Now, ClassId = classId, ComplexId = item.ComplexId, CarId = entityId.ToString() });
            var token = await PaymentUtility.GeneratePaymentToken();
            var client = new HttpClient();
            var transactionDescription = string.Format("پرداخت برای کلاس با شماره {0} میباشد.", classId);

            var jsonContent = JsonSerializer.Serialize(new
            {
                entityId,
                email = item.Email,
                amount = item.Amount,
                mobile = item.Mobile,
                bankCode = _bankCode,
                terminalId = _terminalId,
                merchantId = _merchantId,
                nationalID = item.NationalID,
                redirectUrl = _redirectUrl,
                transactionDescription,
                settlementPortions = new List<SettlementPortions>() { new SettlementPortions { AmountInRials = item.Amount, Iban = _iban } }
            });
            try
            {
                ServicePointManager.ServerCertificateValidationCallback = (a, b, c, d) => true;
                client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);
                var response = await client.PostAsync(_landingPayUrl, new StringContent(jsonContent, Encoding.UTF8, "application/json"));
                byte[] dataBuffer = await response.Content.ReadAsByteArrayAsync();
                Repository<ElectronicPaymentLog>.InsertItem(new ElectronicPaymentLog { Price = item.Amount, CellPhone = item.Mobile, Status = sendToBank, PayDate = DateTime.Now, ClassId = classId, ComplexId = item.ComplexId, ResNum = electronicPayment.Id, Input = jsonContent, Result = JsonSerializer.Serialize(response) });


                return File(dataBuffer, "text/html");
            }
            catch (Exception exception)
            {
                Repository<ElectronicPaymentLog>.InsertItem(new ElectronicPaymentLog { Price = item.Amount, CellPhone = item.Mobile, Status = failed, PayDate = DateTime.Now, ClassId = classId.Value, ComplexId = item.ComplexId, ResNum = electronicPayment.Id, Input = jsonContent, Result = JsonSerializer.Serialize(exception) });
                return null;
            }

        }

        [HttpPost]
        [Route("[controller]/VerifyCentral")]
        public async Task<ExecutionResult> VerifyCentral([FromBody] VerifyCentralPrams item)
        {

            long? backFromTheBank = Repository<EnumerableValue>.GetLast(i => i.EnumerableId == 44 && i.Value.Trim() == "2")?.Id; //بازگشت از بانک
            long? failed = Repository<EnumerableValue>.GetLast(i => i.EnumerableId == 44 && i.Value.Trim() == "4")?.Id; //پرداخت ناموفق
            long? success = Repository<EnumerableValue>.GetLast(i => i.EnumerableId == 44 && i.Value.Trim() == "3")?.Id; //پرداخت ناموفق

            var token = await PaymentUtility.GeneratePaymentToken();
            var client = new HttpClient();

            ServicePointManager.ServerCertificateValidationCallback = (a, b, c, d) => true;
            client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

            var jsonContent = JsonSerializer.Serialize(new
            {
                refNum = item.RefNum,
                amount = item.Amount,
                bankCode = item.BankCode,
                entityId = item.EntityId,
                terminalId = item.TerminalId,
                merchantId = _merchantId,
                paymentDate = item.InvoiceDate,

                //PayerId
                PaymentId = item.paymentId,
                //CustomerId
                //CustomeField
                //TransactionDescription
            });

            try
            {
                HttpResponseMessage response = await client.PostAsync(_verifyCentralUrl, new StringContent(jsonContent, Encoding.UTF8, "application/json"));
                if (response != null)
                {
                    string apiResponse = await response.Content.ReadAsStringAsync();

                    if (!response.IsSuccessStatusCode)
                    {
                        Repository<ElectronicPaymentLog>.InsertItem(new ElectronicPaymentLog { ComplexId = item.ComplexId, Price = item.Amount.ChangeType<double>(), CellPhone = item.Mobile, RefNum = item.RefNum, Status = failed, PayDate = DateTime.Now, ResNum = item.ResNum?.ChangeType<long>(), Input = jsonContent, Result = JsonSerializer.Serialize(response) });
                        return new ExecutionResult(ResultType.Danger, "خطا", "عملیات با شکست مواجه شد.", 400, apiResponse);
                    }
                    else
                    {
                        Repository<ElectronicPaymentLog>.InsertItem(new ElectronicPaymentLog { ComplexId = item.ComplexId, Price = item.Amount.ChangeType<double>(), CellPhone = item.Mobile, RefNum = item.RefNum, Status = success, PayDate = DateTime.Now, ResNum = item.ResNum?.ChangeType<long>(), Input = jsonContent, Result = JsonSerializer.Serialize(response) });
                        return new ExecutionResult(ResultType.Success, "موقق", "عملیات با موفقیت انجام شد.", 200, apiResponse);
                    }
                }
                return new ExecutionResult(ResultType.Danger, "خطا", "بازگشت از بانک ناموفق بود", 400);
            }
            catch (Exception exception)
            {
                Repository<ElectronicPaymentLog>.InsertItem(new ElectronicPaymentLog { ComplexId = item.ComplexId, Price = item.Amount.ChangeType<double>(), CellPhone = item.Mobile, Status = backFromTheBank, RefNum = item.RefNum, PayDate = DateTime.Now, ResNum = item.ResNum?.ChangeType<long>(), Input = jsonContent, Result = JsonSerializer.Serialize(exception) });
                return new ExecutionResult(ResultType.Danger, "خطا", "خطا در سرویس پرداخت الکترونیک", 400);
            }
        }

        #endregion

        #region Purchase 
        [HttpPost]
        [Route("[controller]/Purchase")]
        public async Task<ExecutionResult> Purchase([FromBody] PurchaseParams item)
        {
            long? reserve = Repository<EnumerableValue>.GetLast(i => i.EnumerableId == 45 && i.Value.Trim() == "1")?.Id;
            long? cancel = Repository<EnumerableValue>.GetLast(i => i.EnumerableId == 45 && i.Value.Trim() == "3")?.Id;

            long? classId = Repository<Session>.GetItemById(item.SessionId)?.ClassId;

            var walletPayment = Repository<WalletPayment>.InsertItem(new WalletPayment { Amount = item.AmountAfterDiscount, CellPhone = item.Mobile, Status = reserve.Value, PayDate = DateTime.Now, ClassId = classId, ComplexId = item.ComplexId });

            var authorizationHeader = HttpContext.Request.Headers["access_token"];

            var client = new HttpClient();
            var jsonContent = JsonSerializer.Serialize(new
            {
                lockFlag = 0,
                customerId = item.Mobile,
                subsystemCode = _subSystemCode,
                systemCode = _systemCode,
                ipgrRn = 0,
                description = "پرداخت کیف پول -ورزشگاه",
                purchasedataList = new List<PurchasedataList> { new PurchasedataList {
                                        AmountAfterDiscount = item.AmountAfterDiscount ,
                    AmountBeforeDiscount=item.AmountAfterDiscount,
                    CampaignID= 10000,
                    CustomeField=$"complexId:{item.ComplexId} sessionId:{item.SessionId}",
                    ExternalDescription= "پرداخت کیف پول -ورزشگاه",
                    TerminalID= _purchaseTerminalId.ChangeType<long>(),
                } }
            });
            try
            {
                ServicePointManager.ServerCertificateValidationCallback = (a, b, c, d) => true;
                client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", authorizationHeader);
                var response = await client.PostAsync(_purchaseURL, new StringContent(jsonContent, Encoding.UTF8, "application/json"));
                var apiResponse = await response.Content.ReadAsStringAsync();
                if (response.StatusCode == HttpStatusCode.Unauthorized)
                    return new ExecutionResult(ResultType.Danger, "خطا", "کاربر یافت نگردید، لطفا مجددا نسبت به ورود به سامانه اقدام فرمائید.", 401);
                if (response.StatusCode == HttpStatusCode.BadRequest)
                    return new ExecutionResult(ResultType.Danger, "خطا", "موجودي کارت کافي نیست.", 400);
                Repository<WalletPaymentLog>.InsertItem(new WalletPaymentLog { Amount = item.AmountAfterDiscount, CellPhone = item.Mobile, Status = reserve, PayDate = DateTime.Now, ClassId = classId, ComplexId = item.ComplexId, Input = jsonContent, Result = JsonSerializer.Serialize(response) });

                var options = new JsonSerializerOptions
                {
                    PropertyNamingPolicy = JsonNamingPolicy.CamelCase,
                };
                var resultData = JsonSerializer.Deserialize<List<TransactionResponse>>(apiResponse, options);


                return await RunExceptionProof(async () =>
                {
                    return resultData;
                });



            }
            catch (Exception exception)
            {
                Repository<WalletPaymentLog>.InsertItem(new WalletPaymentLog { Amount = item.AmountAfterDiscount, CellPhone = item.Mobile, Status = cancel, PayDate = DateTime.Now, ClassId = classId.Value, ComplexId = item.ComplexId, Input = jsonContent, Result = JsonSerializer.Serialize(exception) });
                return null;
            }

        }

        [HttpPost]
        [Route("[controller]/Verify")]
        public async Task<ExecutionResult> Verify([FromBody] VerifyParams item)
        {
            long? success = Repository<EnumerableValue>.GetLast(i => i.EnumerableId == 45 && i.Value.Trim() == "2")?.Id;
            long? failed = Repository<EnumerableValue>.GetLast(i => i.EnumerableId == 45 && i.Value.Trim() == "3")?.Id;


            long? classId = Repository<Session>.GetItemById(item.SessionId)?.Id;

            var authorizationHeader = HttpContext.Request.Headers["access_token"];
            var client = new HttpClient();
            var data = new[]
            {
                new
                {
                financialAmountAfterDiscount = item.AmountAfterDiscount,
                    terminalID = _purchaseTerminalId,
                    rrn = item.Rrn,
                    description = "پرداخت از کیف پول - ورزشگاه",
                    stan = item.Stan,
                    dtTime = item.Date,
                    walletId = 0
                }
            };
            var jsonContent = JsonSerializer.Serialize(data);
            try
            {
                ServicePointManager.ServerCertificateValidationCallback = (a, b, c, d) => true;
                client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", authorizationHeader);
                var response = await client.PostAsync(_verifyURL, new StringContent(jsonContent, Encoding.UTF8, "application/json"));
                if (response != null)
                {
                    string apiResponse = await response.Content.ReadAsStringAsync();

                    if (!response.IsSuccessStatusCode)
                    {
                        Repository<WalletPaymentLog>.InsertItem(new WalletPaymentLog { ComplexId = item.ComplexId, Stan = item.Stan.ToString(), Rrn = item.Rrn.ToString(), ClassId = classId, Amount = item.AmountAfterDiscount, CellPhone = item.Mobile, Status = failed, PayDate = DateTime.Now, Input = jsonContent, Result = JsonSerializer.Serialize(response) });
                        return new ExecutionResult(ResultType.Danger, "خطا", "عملیات با شکست مواجه شد.", 400, apiResponse);
                    }
                    else
                    {
                        Repository<WalletPaymentLog>.InsertItem(new WalletPaymentLog { ComplexId = item.ComplexId, Stan = item.Stan.ToString(), Rrn = item.Rrn.ToString(), ClassId = classId, Amount = item.AmountAfterDiscount, CellPhone = item.Mobile, Status = success, PayDate = DateTime.Now, Input = jsonContent, Result = JsonSerializer.Serialize(response) });
                        return new ExecutionResult(ResultType.Success, "موقق", "عملیات با موفقیت انجام شد.", 200, apiResponse);
                    }
                }
                return new ExecutionResult(ResultType.Danger, "خطا", "بازگشت از بانک ناموفق بود", 400);
            }
            catch (Exception exception)
            {
                Repository<WalletPaymentLog>.InsertItem(new WalletPaymentLog { Amount = item.AmountAfterDiscount, Stan = item.Stan.ToString(), Rrn = item.Rrn.ToString(), ClassId = classId, CellPhone = item.Mobile, Status = failed, PayDate = DateTime.Now, ComplexId = item.ComplexId, Input = jsonContent, Result = JsonSerializer.Serialize(exception) });
                return null;
            }

        }

        [HttpGet]
        [Route("[controller]/Balance")]
        public async Task<ExecutionResult> Balance()
        {
            var authorizationHeader = HttpContext.Request.Headers["access_token"];
            if (string.IsNullOrWhiteSpace(authorizationHeader))
                return new ExecutionResult(ResultType.Danger, "ناموفق", "توکن دسترسی وجود ندارد یا معتبر نیست.", 400);


            var client = new HttpClient();
            try
            {
                ServicePointManager.ServerCertificateValidationCallback = (a, b, c, d) => true;
                client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", authorizationHeader);
                var response = await client.GetAsync(_balanceURL);
                if (!response.IsSuccessStatusCode)
                    return new ExecutionResult(ResultType.Danger, "ناموفق", $"خطا در دریافت موجودی. وضعیت HTTP: دلیل: {response.ReasonPhrase}", (int)response.StatusCode);

                string apiResponse = await response.Content.ReadAsStringAsync();
                var result = JsonSerializer.Deserialize<Result>(apiResponse);
                if (result == null)
                    return new ExecutionResult(ResultType.Danger, "ناموفق", "عملیات با شکست مواحه شد.", 400);

                var campaign = result.BalanceList.FirstOrDefault(c => c.CampaignId == 10000);

                return new ExecutionResult(ResultType.Success, "موفق", "عملیات با موفقیت انجام شد.", 200, campaign!);
            }
            catch (Exception exception)
            {
                return new ExecutionResult(ResultType.Danger, "ناموفق", $"یک خطای پیش ‌بینی نشده رخ داده است: {exception.Message}", 400);
            }
        }
        #endregion
    }

    public partial class Result
    {
        [JsonPropertyName("balanceList")]
        public List<BalanceResult> BalanceList { get; set; }

        [JsonPropertyName("swResult")]
        public long SwResult { get; set; }

        [JsonPropertyName("rrn")]
        public long Rrn { get; set; }

        [JsonPropertyName("stan")]
        public long Stan { get; set; }

        [JsonPropertyName("transactionDate")]
        public DateTimeOffset TransactionDate { get; set; }

        [JsonPropertyName("responseStaus")]
        public List<ResponseStau> ResponseStaus { get; set; }
    }

    public partial class BalanceResult
    {
        [JsonPropertyName("campaignID")]
        public long CampaignId { get; set; }

        [JsonPropertyName("campaignName")]
        public string CampaignName { get; set; }

        [JsonPropertyName("balance")]
        public long Balance { get; set; }

        [JsonPropertyName("balanceLocked")]
        public long BalanceLocked { get; set; }

        [JsonPropertyName("sumBalanceLocked")]
        public long SumBalanceLocked { get; set; }
    }

    public partial class ResponseStau
    {
        [JsonPropertyName("statusCode")]
        public long StatusCode { get; set; }

        [JsonPropertyName("messageCode")]
        public long MessageCode { get; set; }

        [JsonPropertyName("message")]
        public string Message { get; set; }

        [JsonPropertyName("innerException")]
        public object InnerException { get; set; }

        [JsonPropertyName("result")]
        public object Result { get; set; }

        [JsonPropertyName("translate")]
        public bool Translate { get; set; }

    }



}

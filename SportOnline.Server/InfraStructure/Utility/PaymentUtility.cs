using sportOnline.Infrastructure;
using SportOnline.Infrastructure;
using SportOnline.Server.Models;
using System.Globalization;
using System.Net.Http.Headers;
using System.Text;

namespace sportOnline.InfraStructure.Utility
{
    public static class PaymentUtility
    {

        public static async Task<string?> GeneratePaymentToken()

        {
            string clientId = "lB46bwp8ST8RlYhAJPT6oJPGYRLrVsGwS1m78R-GurQ.apigateway.tehran.ir";
            string clientSecret = "4imFRm1dfi7FA6w6-nAhQh87Toka5m0Zn7Q3TkaZwgc";
            string text = $"{clientId}:{clientSecret}";
            string base64String = Convert.ToBase64String(Encoding.UTF8.GetBytes(text));

            using var client = new HttpClient();
            var content = new FormUrlEncodedContent(new Dictionary<string, string>
            {
                ["grant_type"] = "client_credentials",
                ["scope"] = ""
            });

            client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Basic", base64String);

            var response = await client.PostAsync("https://srv168-apigateway.tehran.ir/ApiContainer.sso.RCL1/connect/token", content);
            if (!response.IsSuccessStatusCode)
            {
                string responseContent = await response.Content.ReadAsStringAsync();
                throw new HttpRequestException($"Failed to obtain access token. Response: {responseContent}");
            }

            var token = await response.Content.ReadFromJsonAsync<Token>();
            return token?.access_token;

        }

        public static long FactorGenerator()
        {
            PersianCalendar persianDate = new PersianCalendar();
            string subSystemCode = Utilities.GetValueFromConfiguration("factorGenerator:SubSystemCode")!; //2
            string systemCode = Utilities.GetValueFromConfiguration("factorGenerator:SystemCode")!;//3
            var year = persianDate.GetYear(DateTime.Now);//2

            var lastElectronicPayment = Repository<ElectronicPayment>.GetLast();
            string lastCounter = "";
            if (lastElectronicPayment == null)
                lastCounter = "1000000000";
            else
            {
                lastCounter = lastElectronicPayment!.CarId;
                if (string.IsNullOrEmpty(lastCounter))
                    lastCounter = "1000000000";
                else
                {
                    var lastYear = lastCounter.Substring(5, 2);
                    lastCounter = year > ("14" + lastYear).ChangeType<int>() ? "1000000000" : lastCounter.Substring(9, 10);
                }

            }

            var newCarId = subSystemCode + systemCode + year.ToString().Substring(2, 2) + "00" + (lastCounter.ChangeType<long>() + 1).ToString();
            return newCarId.ChangeType<long>();
        }

    }



}


public class PosInformationEntry
{
    public int OfficeNo { get; set; }
}

public class GetPosInformation
{
    public string OfficeDes { get; set; }
    public string Ip { get; set; }
    public byte BankCode { get; set; }
}
public class PosPaymentInput
{
    public long Amount { get; set; }
    public long EntityId { get; set; }
    public string TransactionDescription { get; set; }
    public long TerminalId { get; set; }
    public long MerchantId { get; set; }
    public string CustomerId { get; set; }
    public string RedirectUrl { get; set; }
    public int BankCode { get; set; }
    public string NationalID { get; set; }
    public string Mobile { get; set; }
    public string? Email { get; set; }

    public List<SettlementPortions> settlementPortions { get; set; }
}
public class SettlementPortions
{
    public string Iban { get; set; }
    //public string PaymentID { get; set; }
    public long AmountInRials { get; set; }
}
public class PosStoreOutPut
{
    public string Message { get; set; }
    public bool Success { get; set; }
    public string InvoiceDate { get; set; }
    public PosInformation posInformation { get; set; }
    public TransactionInfo transactionInfo { get; set; }

}
public class PosInformation
{
    public string serialNumber { get; set; }
}
public class TransactionInfo
{
    public string svc { get; set; }
    public string stan { get; set; }
    public string rrn { get; set; }
}
using Microsoft.AspNetCore.Mvc;
using sportOnline.Infrastructure;
using sportOnline.Infrastructure.Filter;
using sportOnline.InfraStructure;
using sportOnline.InfraStructure.Utility;
using SportOnline.Infrastructure;
using SportOnline.Server.Models;
using System.Net;
using System.Net.Http.Headers;
using System.Text;
using System.Text.Json;

namespace sportOnline.Controllers
{
    [ApiController]
    public class GetComplexController : BaseController
    {

        private readonly string _apiUrl = Utilities.GetValueFromConfiguration("CustomConfig:Url")!;

        //[ApiAuthorize]
        [HttpGet]
        [Route("[controller]/GetAllComplex")]
        public async Task<ExecutionResult> GetAllComplex()
        {
            string url = _apiUrl + "/GetAllComplex";
            var token = await Utilities.GetTokenFromCache();
            var client = new HttpClient();
            ServicePointManager.ServerCertificateValidationCallback = (a, b, c, d) => true;
            client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);
            var response = await client.GetAsync(url);
            response.EnsureSuccessStatusCode();
            var apiResponse = await response.Content.ReadAsStringAsync();
            var options = new JsonSerializerOptions
            {
                PropertyNamingPolicy = JsonNamingPolicy.CamelCase,
            };
            var resultData = JsonSerializer.Deserialize<ComplexResponse>(apiResponse, options);

            return await RunExceptionProof(async () =>
            {
                return resultData;
            });
        }
        [HttpGet]
        [Route("[controller]/TicketList")]
        public async Task<ExecutionResult> TicketList([FromQuery] string mobileNumber)
        {
            string url = _apiUrl + "/TicketList?mobileNumber=" + mobileNumber;
            var token = await Utilities.GetTokenFromCache();
            var client = new HttpClient();
            ServicePointManager.ServerCertificateValidationCallback = (a, b, c, d) => true;
            client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);
            var response = await client.GetAsync(url);
            response.EnsureSuccessStatusCode();
            var apiResponse = await response.Content.ReadAsStringAsync();
            var options = new JsonSerializerOptions
            {
                PropertyNamingPolicy = JsonNamingPolicy.CamelCase,
            };
            var result = JsonSerializer.Deserialize<TicketListResponse>(apiResponse, options);
            var resultData = result.Results.Where(i => i.ConfirmationDate != null).Select(i => new TicketModel
            {
                TicketDatePersian = PersianDateConverter.ToPersianDate(i.ConfirmationDate, "dddd, dd MMMM, yyyy"),
                ComplexTitle = i.ComplexTitle,
                FieldTitle = i.FieldTitle,
                Count = i.Count,
                PayAmount = i.PayAmount,
                TicketId = i.TicketId,
                StartTime = i.StartTime,
                FinishTime = i.FinishTime,
            }).Skip(1).Take(15).ToList();
            return await RunExceptionProof(async () =>
            {
                return resultData;
            });
        }
        [HttpGet]
        [Route("[controller]/GetComplexById")]
        public async Task<ExecutionResult> GetComplexById([FromQuery] long id)
        {
            string url = _apiUrl + "/GetComplexById?complexId=" + id;
            var token = await Utilities.GetTokenFromCache();
            var client = new HttpClient();
            ServicePointManager.ServerCertificateValidationCallback = (a, b, c, d) => true;
            client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);
            var response = await client.GetAsync(url);
            response.EnsureSuccessStatusCode();
            var apiResponse = await response.Content.ReadAsStringAsync();
            var options = new JsonSerializerOptions
            {
                PropertyNamingPolicy = JsonNamingPolicy.CamelCase,
            };
            var resultData = JsonSerializer.Deserialize<ComplexByIdResponse>(apiResponse, options);

            return await RunExceptionProof(async () =>
            {
                return resultData.Complex;
            });

        }

        [HttpGet]
        [Route("[controller]/GetComplexAssets")]
        public async Task<ExecutionResult> GetComplexAssets([FromQuery] long id)
        {
            string url = _apiUrl + "/GetComplexAssets?complexId=" + id;
            var token = await Utilities.GetTokenFromCache();
            var client = new HttpClient();
            ServicePointManager.ServerCertificateValidationCallback = (a, b, c, d) => true;
            client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);
            var response = await client.GetAsync(url);
            response.EnsureSuccessStatusCode();
            var apiResponse = await response.Content.ReadAsStringAsync();

            // Deserialize the JSON response into ComplexAssetsResponse object
            var options = new JsonSerializerOptions
            {
                PropertyNamingPolicy = JsonNamingPolicy.CamelCase,
            };

            var resultData = JsonSerializer.Deserialize<ComplexAssetsResult>(apiResponse, options);

            return await RunExceptionProof(async () =>
            {
                return resultData;
            });
        }
        [ApiAuthorize]
        [HttpGet]
        [Route("[controller]/GetMessage")]
        public async Task<ExecutionResult> GetMessage([FromQuery] long? complexId = null, long? reserveId = null)
        {
            string url = _apiUrl + "/GetMessage?complexId=" + complexId + "&reserveId=" + reserveId;
            var token = await Utilities.GetTokenFromCache();
            var client = new HttpClient();
            ServicePointManager.ServerCertificateValidationCallback = (a, b, c, d) => true;
            client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);
            var response = await client.GetAsync(url);
            response.EnsureSuccessStatusCode();
            var apiResponse = await response.Content.ReadAsStringAsync();
            var options = new JsonSerializerOptions
            {
                PropertyNamingPolicy = JsonNamingPolicy.CamelCase,
            };
            var resultData = JsonSerializer.Deserialize<MessageResponse>(apiResponse, options);

            return await RunExceptionProof(async () =>
            {
                return resultData;
            });
        }
        [ApiAuthorize]
        [HttpGet]
        [Route("[controller]/GetComplexField")]
        public async Task<ExecutionResult> GetComplexField([FromQuery] long complexId, long gender)
        {
            string url = _apiUrl + "/GetComplexField?complexId=" + complexId + "&Type=185&gender=" + gender;
            var token = await Utilities.GetTokenFromCache();
            var client = new HttpClient();
            ServicePointManager.ServerCertificateValidationCallback = (a, b, c, d) => true;
            client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);
            var response = await client.GetAsync(url);
            response.EnsureSuccessStatusCode();
            var apiResponse = await response.Content.ReadAsStringAsync();
            var options = new JsonSerializerOptions
            {
                PropertyNamingPolicy = JsonNamingPolicy.CamelCase,
            };
            var result = JsonSerializer.Deserialize<CoursDetaileResultView>(apiResponse, options);
            var returnResponse = result?.Courses.ToList();
            var noDupsList = new HashSet<FieldResult>(returnResponse.Select(i => new FieldResult { FieldId = i.FieldId, Field = i.Field })).ToList();
            return await RunExceptionProof(async () =>
            {
                return noDupsList;
            });
        }
        [ApiAuthorize]
        [HttpGet]
        [Route("[controller]/GetComplexByFilter")]
        public async Task<ExecutionResult> GetComplexByFilter([FromQuery] ComplexFilter item)
        {

            string url = _apiUrl + "/GetComplexByFilter?complexTitle=" + item.ComplexTitle + "&assetType=" + item.AssetType + "&complexType=" + item.ComplexType + "&cmplexGender=" + item.ComplexGender + "&courseType=" + item.CourseType + "&region=" + item.Region;

            var token = await Utilities.GetTokenFromCache();
            var client = new HttpClient();
            ServicePointManager.ServerCertificateValidationCallback = (a, b, c, d) => true;
            client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);
            var response = await client.GetAsync(url);
            response.EnsureSuccessStatusCode();
            var apiResponse = await response.Content.ReadAsStringAsync();
            var options = new JsonSerializerOptions
            {
                PropertyNamingPolicy = JsonNamingPolicy.CamelCase,
            };
            var result = JsonSerializer.Deserialize<ComplexResponse>(apiResponse, options);
            var returnResponse = result?.Complex.ToList();
            return await RunExceptionProof(async () =>
            {
                return returnResponse;
            });
        }
        [ApiAuthorize]
        [HttpPost]
        [Route("[controller]/GetSessionTimeResultByDate")]
        public async Task<ExecutionResult> GetSessionTimeResultByDate([FromBody] GetSessionRequestBody requestBody)
        {

            //var dateNow = DateTime.Now.Date;
            long complexId = requestBody.ComplexId;
            long fieldId = requestBody.FieldId;
            //DateTime fromDate = requestBody.FromDate < dateNow ? dateNow : requestBody.FromDate;
            //DateTime toDate = fromDate.AddDays(1).Date;

            var gender = requestBody.Gender;

            string url = _apiUrl + "/GetSessionTimeResultByDate";
            var token = await Utilities.GetTokenFromCache();
            var client = new HttpClient();
            ServicePointManager.ServerCertificateValidationCallback = (a, b, c, d) => true;
            client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

            var jsonContent = JsonSerializer.Serialize(new
            {
                complexId,
                fieldId,
                fromDate = requestBody.FromDate.Date,
                toDate = requestBody.FromDate.Date,
                gender = requestBody.Gender == 214 ? "Male" : "Female"
            });

            var response = await client.PostAsync(url, new StringContent(jsonContent, Encoding.UTF8, "application/json"));
            var apiResponse = await response.Content.ReadAsStringAsync();
            if (response.StatusCode == HttpStatusCode.BadRequest)
                return new ExecutionResult(ResultType.Danger, "خطای سرویس", "سانس فعالی یافت نگردید.", 400);
            var options = new JsonSerializerOptions
            {
                PropertyNamingPolicy = JsonNamingPolicy.CamelCase,
            };
            var data = JsonSerializer.Deserialize<SessionDetailResultView>(apiResponse, options);
            if (data.Errors != null)
                return new ExecutionResult(ResultType.Danger, "خطای سرویس", data.Errors.ToString(), 1001);
            if (data.Sessions == null)
                return new ExecutionResult(ResultType.Danger, "خطای سرویس", "سانس فعالی یافت نگردید", 1001);

            int percentage = 100;
            var applicationSetting = Repository<ApplicationSetting>.GetLast(i => i.FieldName == "StoreRemainingCapacity");
            if (applicationSetting is not null && !string.IsNullOrEmpty(applicationSetting.Value))
            {
                percentage = applicationSetting.Value.ChangeType<int>();
            }

            var result = data.Sessions.Select(i => new SessionDetaile
            {
                PersianStartDate = PersianDateConverter.ToPersianDate(i.StartTime, "dddd, MMMM dd, yyyy"),
                PersianFinishDate = PersianDateConverter.ToPersianDate(i.FinishTime, "dddd, MMMM dd, yyyy"),
                PersianStartTime = PersianDateConverter.ToPersianDate(i.StartTime, "{0:hh:mm tt}"),
                PersianFinishTime = PersianDateConverter.ToPersianDate(i.FinishTime, "{0:hh:mm tt}"),
                Field = i.Field,
                FieldTendency = i.FieldTendency,
                Gender = i.Gender,
                Id = i.Id,
                Price = i.Price,
                UsageDuration = i.UsageDuration,
                RemainingCapacity = (i.RemainingCapacity * percentage) / 100,
                Place = i.Place,
            }).ToList();
            return await RunExceptionProof(async () =>
            {
                return result;
            });
        }




        [HttpPost]
        [Route("[controller]/TicketReservation")]
        public async Task<ExecutionResult> TicketReservation([FromBody] TicketReservationRequestBody requestBody)
        {
            string url = _apiUrl + "/TicketReservation";
            var token = await Utilities.GetTokenFromCache();
            var client = new HttpClient();
            ServicePointManager.ServerCertificateValidationCallback = (a, b, c, d) => true;
            client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);
            var now = DateTime.Now;
            var jsonContent = JsonSerializer.Serialize(new
            {
                courseType = 185,
                count = requestBody.Count,
                reserveDate = new DateTime(now.Year, now.Month, now.Day, now.Hour, now.Minute, now.Second, DateTimeKind.Utc),// DateTime.UtcNow,
                mobile = requestBody.Mobile,
                sessionId = requestBody.SessionId,
                complexId = requestBody.ComplexId,
                storeKey = "975d94eb-50ba-42ec-a1ce-0501dd3b4b7f",
                referenceCode = ""
            });

            var response = await client.PostAsync(url, new StringContent(jsonContent, Encoding.UTF8, "application/json"));

            // response.EnsureSuccessStatusCode();
            var apiResponse = await response.Content.ReadAsStringAsync();
            var options = new JsonSerializerOptions
            {
                PropertyNamingPolicy = JsonNamingPolicy.CamelCase,
            };
            var result = JsonSerializer.Deserialize<TicketReservationResultView>(apiResponse, options);
            return await RunExceptionProof(async () =>
            {
                return result;
            });
        }


        [HttpPost]
        [Route("[controller]/ConfirmReservation")]
        public async Task<ExecutionResult> ConfirmReservation([FromBody] ConfirmReservationBody requestBody)
        {
            string url = _apiUrl + "/ConfirmReservation";
            var token = await Utilities.GetTokenFromCache();
            var client = new HttpClient();
            ServicePointManager.ServerCertificateValidationCallback = (a, b, c, d) => true;
            client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

            var jsonContent = JsonSerializer.Serialize(new
            {
                trackingCode = requestBody.TrackingCode,
                reserveId = requestBody.ReserveId,
                transactionId = requestBody.TransactionId ?? ""
            });

            var response = await client.PostAsync(url, new StringContent(jsonContent, Encoding.UTF8, "application/json"));

            //response.EnsureSuccessStatusCode();
            var apiResponse = await response.Content.ReadAsStringAsync();
            var options = new JsonSerializerOptions
            {
                PropertyNamingPolicy = JsonNamingPolicy.CamelCase,
            };
            var resultJson = JsonSerializer.Deserialize<ConfirmReservationResultView>(apiResponse, options);
            long result = 0;
            if (resultJson != null)
            {
                result = resultJson.Result.TicketId;

            }
            return await RunExceptionProof(async () =>
            {
                var message = string.Format("کاربر گرامی بلیط شما با شماره پیگیری {0} با موفقیت ثبت گردید", result);
                Utilities.SendSMS(requestBody.Mobile, message);
                return result;
            });

        }

        [HttpGet]
        [Route("[controller]/getTicketById")]
        public async Task<ExecutionResult> getTicketById([FromQuery] long ticketId, string mobileNumber)
        {
            string url = _apiUrl + "/Ticket";
            var token = await Utilities.GetTokenFromCache();
            var client = new HttpClient();
            ServicePointManager.ServerCertificateValidationCallback = (a, b, c, d) => true;
            client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);
            var jsonContent = JsonSerializer.Serialize(new
            {
                ticketId = ticketId,
                mobileNumber = mobileNumber,
            });
            var response = await client.PostAsync(url, new StringContent(jsonContent, Encoding.UTF8, "application/json"));

            //response.EnsureSuccessStatusCode();
            var apiResponse = await response.Content.ReadAsStringAsync();
            var options = new JsonSerializerOptions
            {
                PropertyNamingPolicy = JsonNamingPolicy.CamelCase,
            };
            var result = JsonSerializer.Deserialize<TicketResultView>(apiResponse, options);
            return await RunExceptionProof(async () =>
            {
                return result;
            });
        }


        public class GetSessionRequestBody
        {
            public long ComplexId { get; set; }
            public long FieldId { get; set; }
            public long Gender { get; set; }
            public DateTime FromDate { get; set; }
        }
        public class ComplexFilter
        {

            public string? ComplexTitle { get; set; }
            public string? AssetType { get; set; }
            public long? ComplexType { get; set; }
            public long? ComplexActivity { get; set; }
            public long? ComplexGender { get; set; }
            public string? FieldTitle { get; set; }
            public long? CourseType { get; set; }
            public long? Region { get; set; }
        }
        public class ConfirmReservationBody
        {
            public Guid TrackingCode { get; set; }
            public long ReserveId { get; set; }
            public string? TransactionId { get; set; }
            public string? Mobile { get; set; }
        }
    }

    public class TicketReservationRequestBody
    {
        public long Count { get; set; }
        public long SessionId { get; set; }
        public long ComplexId { get; set; }
        public string? ReferenceCode { get; set; }
        public string Mobile { get; set; } = null!;
    }
    public class FieldResult
    {
        public long FieldId { get; set; }
        public string Field { get; set; } = null!;

        public override bool Equals(object obj)
        {
            if (obj is FieldResult other)
            {
                return FieldId == other.FieldId && Field == other.Field;
            }
            return false;
        }

        public override int GetHashCode()
        {
            return HashCode.Combine(FieldId, Field);
        }
    }

}
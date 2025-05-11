using Microsoft.Extensions.Caching.Memory;
using sportOnline.Infrastructure;
using SportOnline.Infrastructure;
using SportOnline.Server.Models;
using System.Net;
using System.Net.Http;
using System.Net.Http.Headers;
using System.Net.Http.Json;
using System.Text;
using System.Text.Json;

namespace sportOnline.InfraStructure.Utility
{
    public static class Utilities
    {
        private static readonly MemoryCache _cache = new MemoryCache(new MemoryCacheOptions());
        private static readonly HttpClient _httpClient = new();
        public static async Task<string?> SetTokenAsync()
        {
            string clientId = GetValueFromConfiguration("CustomConfig:ClientId");
            string clientSecret = GetValueFromConfiguration("CustomConfig:ClientSecret");
            string text = $"{clientId}:{clientSecret}";
            string base64String = Convert.ToBase64String(Encoding.UTF8.GetBytes(text));

            using var client = new HttpClient();
            var content = new FormUrlEncodedContent(new Dictionary<string, string>
            {
                ["grant_type"] = "client_credentials",
                ["scope"] = ""
            });

            client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Basic", base64String);

            var response = await client.PostAsync("https://srv167-apigateway.tehran.ir/ApiContainer.SSO.RCL1/connect/token", content);
            if (!response.IsSuccessStatusCode)
            {
                string responseContent = await response.Content.ReadAsStringAsync();
                throw new HttpRequestException($"Failed to obtain access token. Response: {responseContent}");
            }

            var token = await response.Content.ReadFromJsonAsync<Token>();
            _cache.Set("access_token", token?.access_token, TimeSpan.FromHours(1));
            return token?.access_token;
        }
        public static async Task<string?> GetTokenFromCache()
        {
            if (_cache.TryGetValue<string>("access_token", out var accessToken))
            {
                return accessToken;
            }
            var token = await SetTokenAsync();
            return token;
        }
        public static string? GetValueFromConfiguration(string key)
        {
            IConfigurationRoot configuration = new ConfigurationBuilder()
                                   .SetBasePath(AppDomain.CurrentDomain.BaseDirectory)
                                   .AddJsonFile("appsettings.json")
                                   .Build();
            string apiUrl = configuration.GetSection(key).Value;
            return apiUrl;
        }
        public static T GetApplicationSetting<T>(string key)
        {
            var setting = Repository<ApplicationSetting>.GetLast(s => s.FieldName == key);
            return setting.Value.ChangeType<T>();
        }
        public static async Task<bool> SendSMS(string cellPhone, string message)
        {
            try
            {
                string url = GetApplicationSetting<string>("smsUrl");
                string smsToken = await GetTokenFromCache();


                _httpClient.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", smsToken);

                var param = new SmsParam()
                {
                    from = GetApplicationSetting<string>("number"),
                    to = cellPhone,
                    message = message,
                    username = GetApplicationSetting<string>("smsUsername"),
                    password = GetApplicationSetting<string>("ServicePass"),
                    applicationUsername = GetApplicationSetting<string>("ApplicationUserName"),
                    priority = 0
                };

                var jsonContent = JsonSerializer.Serialize(param);
                using var content = new StringContent(jsonContent, Encoding.UTF8, "application/json");

                using HttpResponseMessage response = await _httpClient.PostAsync(url, content);

                var apiResponse = await response.Content.ReadAsStringAsync();
                if (response.StatusCode == HttpStatusCode.BadRequest)
                {

                    Repository<SmsHistory>.InsertItem(new SmsHistory { CellPhone = cellPhone, Date = DateTime.Now, HasError = true, Text = apiResponse, UserId = null });
                    return false;

                }
                var options = new JsonSerializerOptions
                {
                    PropertyNamingPolicy = JsonNamingPolicy.CamelCase,
                };
                return true;

            }
            
            catch (Exception exception)
            {
                Repository<SmsHistory>.InsertItem(new SmsHistory { CellPhone = cellPhone, Date = DateTime.Now, HasError = true, Text = exception.GetBaseException().Message, UserId = null });
                return false;
            }
        }
        public class SmsParam
        {
            public string? from { get; set; }
            public string? to { get; set; }
            public string? message { get; set; }
            public string username { get; set; }
            public string? password { get; set; }
            public string applicationUsername { get; set; }
            public int priority { get; set; }
        }
    }
}

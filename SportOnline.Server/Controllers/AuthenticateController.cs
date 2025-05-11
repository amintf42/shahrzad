using IdentityModel.Client;
using Microsoft.AspNetCore.Mvc;
using Microsoft.Extensions.Caching.Memory;
using sportOnline.Infrastructure;
using sportOnline.InfraStructure;
using sportOnline.InfraStructure.Utility;
using System.IdentityModel.Tokens.Jwt;
using System.Net;
using System.Net.Http.Headers;
using System.Text.Json.Serialization;

namespace sportOnline.Controllers

{
    [ApiController]
    public class AuthenticateController : BaseController

    {
        private static readonly MemoryCache _cache = new MemoryCache(new MemoryCacheOptions());
        private readonly string _apiUrl = Utilities.GetValueFromConfiguration("CustomConfig:Url");

        [HttpPost]
        [Route("[controller]/Athorization")]
        public string Athorization()

        {
            string clientId = Utilities.GetValueFromConfiguration("CustomConfig:LoginClientId");
            string redirect_uri = Utilities.GetValueFromConfiguration("CustomConfig:Loginredirect_uri");
            string url = @"https://srv165-apigateway.tehran.ir/ApiContainer.SSO.RCL2/connect/authorize?response_type=code&client_id=" + clientId + "&redirect_uri=" + redirect_uri + "&scope=openid&state=sport";
            return url;
        }
        [HttpPost]
        [Route("[controller]/UserAthorization")]
        public string UserAthorization()
        {
            string clientId = Utilities.GetValueFromConfiguration("CustomConfig:LoginClientId");
            string redirect_uri = Utilities.GetValueFromConfiguration("CustomConfig:Loginredirect_uri");
            string url = @"https://srv169-apigateway.tehran.ir/ApiContainer.SSO.RCL1/connect/authorize?response_type=code&client_id=" + clientId + "&redirect_uri=" + redirect_uri + "&scope=openid&state=sport";
            return url;
        }
        [HttpPost]
        [Route("[controller]/LogOut")]
        public string LogOut()
        {
            var idToken = string.Empty;
            if (_cache.TryGetValue<string>("AthorizationToken", out var accessToken))
            {
                idToken = accessToken;
            }
            string logouturl = $"https://srv165-apigateway.tehran.ir/ApiContainer.SSO.RCL1/connect/endsession?&id_token_hint=" + idToken; Response.Redirect(logouturl, false);
            return logouturl;
        }
        [HttpGet]
        [Route("[controller]/GetToken")]
        public async Task<ExecutionResult> GetToken([FromQuery] string state, string code)
        {
            string clientId = Utilities.GetValueFromConfiguration("CustomConfig:LoginClientId")!;
            string redirect_uri = Utilities.GetValueFromConfiguration("CustomConfig:Loginredirect_uri")!;
            string clientSecret = Utilities.GetValueFromConfiguration("CustomConfig:LoginClientSecret")!;
            string loginAddress = Utilities.GetValueFromConfiguration("CustomConfig:LoginAddress")!;
            var client = new HttpClient();
            var tokenResponse = client.RequestAuthorizationCodeTokenAsync(new AuthorizationCodeTokenRequest
            {

                Address = loginAddress,
                ClientId = clientId,
                ClientSecret = clientSecret,
                Code = code,
                RedirectUri = redirect_uri,
            }).Result;
            var handler = new JwtSecurityTokenHandler();
            var jwtToken = handler.ReadJwtToken(tokenResponse.AccessToken);

            var tokenResult = new TokenResponse
            {
                AccessToken = tokenResponse.AccessToken,
                Error = tokenResponse.Error,
                TokenType = tokenResponse.TokenType,
                ExpiresIn = tokenResponse.ExpiresIn,
                RefreshToken = tokenResponse.RefreshToken,
            };

            var userResult = new UserInfoResult
            {
                DisplayName = jwtToken.Claims.First(claim => claim.Type == "DisplayName").Value,
                Email = jwtToken.Claims.First(claim => claim.Type == "email").Value,
                FamilyName = jwtToken.Claims.First(claim => claim.Type == "family_name").Value,
                Gender = jwtToken.Claims.First(claim => claim.Type == "Gender").Value,
                Mobile = jwtToken.Claims.First(claim => claim.Type == "Mobile").Value,
                NationalCode = jwtToken.Claims.First(claim => claim.Type == "NationalCode").Value,
            };
            var result = new Result { Token = tokenResult, UserInfo = userResult };

            var userName = jwtToken.Claims.First(claim => claim.Type == "sub").Value;

            _cache.Set("AthorizationToken", tokenResponse.AccessToken, TimeSpan.FromHours(1));

            return await RunExceptionProof(async () =>
            {
                return result;
            });
        }
        [HttpPost]
        [Route("[controller]/PostlandingPay")]
        public string PostlandingPay()
        {
            //var payment = PaymentUtility.pos();
            return "";
        }
        [HttpGet]
        [Route("[controller]/SendSmsForAuthentication")]
        public async Task<ExecutionResult> SendSmsForAuthentication([FromQuery] string mobile)
        {
            string url = _apiUrl + "/SendSmsForAuthentication?mobile=" + mobile;
            var token = await Utilities.GetTokenFromCache();
            var client = new HttpClient();
            ServicePointManager.ServerCertificateValidationCallback = (a, b, c, d) => true;
            client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);
            var response = await client.GetAsync(url);
            response.EnsureSuccessStatusCode();
            var apiResponse = await response.Content.ReadAsStringAsync();
            return await RunExceptionProof(async () =>
            {
                if (apiResponse.Contains("true"))
                    return true;
                return false;
            });



        }
        [HttpGet]
        [Route("[controller]/ConfirmSms")]
        public async Task<ExecutionResult> ConfirmSms([FromQuery] string mobile, string code)
        {

            string url = _apiUrl + "/ConfirmSms?mobile=" + mobile + "&code=" + code;
            var token = await Utilities.GetTokenFromCache();
            var client = new HttpClient();
            ServicePointManager.ServerCertificateValidationCallback = (a, b, c, d) => true;
            client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);
            var response = await client.GetAsync(url);
            response.EnsureSuccessStatusCode();
            var apiResponse = await response.Content.ReadAsStringAsync();



            return await RunExceptionProof(async () =>
            {
                if (apiResponse.Contains("true"))
                    return true;
                return false;
            });


        }
        [HttpGet]
        [Route("[controller]/ApiAthorization")]
        public LoginResult ApiAthorization()
        {
            var token = Utilities.SetTokenAsync().Result;
            var apiToken = TokenManager.CreateToken(token);
            var handler = new JwtSecurityTokenHandler();
            var tokenRead = handler.ReadToken(apiToken) as JwtSecurityToken;
            var result = new LoginResult { Token = apiToken, ExpireTime = (Int64)tokenRead.ValidTo.ToUniversalTime().Subtract(new DateTime(1970, 1, 1, 0, 0, 0, DateTimeKind.Utc)).TotalMilliseconds };
            return result;
        }
        public class LoginResult
        {
            public string Token { get; set; }
            public long ExpireTime { get; set; }
        }


        public class TokenResponse
        {
            [JsonPropertyName("error")]
            public string? Error { get; set; }

            [JsonPropertyName("access_token")]
            public string? AccessToken { get; set; }

            [JsonPropertyName("token_type")]
            public string? TokenType { get; set; }

            [JsonPropertyName("expires_in")]
            public int? ExpiresIn { get; set; }

            [JsonPropertyName("refresh_token")]
            public string? RefreshToken { get; set; }
            public bool IsShahrzad { get; set; } = false;

        }

        public class UserInfoResult
        {

            [JsonPropertyName("family_name")]
            public string FamilyName { get; set; }

            [JsonPropertyName("email")]
            public string Email { get; set; }

            [JsonPropertyName("DisplayName")]
            public string DisplayName { get; set; }

            [JsonPropertyName("NationalCode")]
            public string NationalCode { get; set; }

            [JsonPropertyName("Gender")]
            public string Gender { get; set; }

            [JsonPropertyName("Mobile")]
            public string Mobile { get; set; }


        }
        public class Result
        {
            public UserInfoResult? UserInfo { get; set; }
            public TokenResponse? Token { get; set; }
        }

    }
}

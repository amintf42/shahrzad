using Microsoft.AspNetCore.Mvc;
using sportOnline.Infrastructure;
using sportOnline.InfraStructure.Utility;
using System.IdentityModel.Tokens.Jwt;
using System.Net;
using System.Net.Http.Headers;
using System.Text;
using System.Text.Json;
using System.Text.Json.Serialization;

[ApiController]
public class AuthController : BaseController
{
    private readonly string _clientId = Utilities.GetValueFromConfiguration("AuthenticateConfig:ClientId")!;
    private readonly string _clientSecret = Utilities.GetValueFromConfiguration("AuthenticateConfig:ClientSecret")!;
    private readonly string _connectToken = Utilities.GetValueFromConfiguration("AuthenticateConfig:ConnectToken")!;

    private readonly IHttpClientFactory _clientFactory;

    public AuthController(IHttpClientFactory clientFactory)
    {
        _clientFactory = clientFactory;
    }

    [Route("[controller]/Index")]
    [HttpGet()]
    public async Task<ExecutionResult> Index([FromQuery] string token)
    {
        if (!string.IsNullOrEmpty(token))
        {
            try
            {
                byte[] data = Convert.FromBase64String(token);
                string refreshToken = Encoding.UTF8.GetString(data);
                var tokenResult = await GetAccessToken(refreshToken);
                if (!string.IsNullOrEmpty(tokenResult.Error))
                {
                    return new ExecutionResult(ResultType.Danger, "خطای سرویس", tokenResult!.Error, 400);
                }
                var jwtSecurityToken = new JwtSecurityTokenHandler().ReadJwtToken(tokenResult.AccessToken);
                string payloadJson = JsonSerializer.Serialize(jwtSecurityToken.Payload);
                UserInfoResult? userResult = JsonSerializer.Deserialize<UserInfoResult>(payloadJson);
                var result = new Result { Token = tokenResult, UserInfo = userResult };
                return await RunExceptionProof(async () =>
                {
                    return result;

                });
            }
            catch
            {
                return new ExecutionResult(ResultType.Danger, "خطای سرویس", "عملیات با شکست مواجه شد", 400);

            }
        }
        return new ExecutionResult(ResultType.Danger, "خطای سرویس", "عملیات با شکست مواجه شد", 400);
    }

    private async Task<TokenResponse> GetAccessToken(string refreshToken)
    {
        var client = _clientFactory.CreateClient();

        client.DefaultRequestHeaders.Accept.Clear();
        client.DefaultRequestHeaders.Accept.Add(new MediaTypeWithQualityHeaderValue("application/json"));
        string data = $"{_clientId}:{_clientSecret}";
        byte[] dataConvertToByte = System.Text.Encoding.UTF8.GetBytes(data);
        string base64Token = Convert.ToBase64String(dataConvertToByte);

        client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Basic", base64Token);

        var requestData = new List<KeyValuePair<string, string>>
    {
        new("grant_type", "refresh_token"),
        new("refresh_token", refreshToken),
    };
        var requestBody = new FormUrlEncodedContent(requestData);

        var result = await client.PostAsync(_connectToken, requestBody);
        var response = await result.Content.ReadAsStringAsync();
        if (result.StatusCode == HttpStatusCode.BadRequest)
            return new TokenResponse { Error = "خطای اهراز هویت، لطفا مجددا بررسی فرمائید." };
        if (result.StatusCode == HttpStatusCode.Forbidden)
            return new TokenResponse { Error = "دسترسی شما به وب‌سایت موردنظر مجاز نبوده یا منبع موردنظر درحال‌حاضر در دسترس نیست." };
        if (result.StatusCode == HttpStatusCode.Unauthorized)
            return new TokenResponse { Error = "خطای احراز هویت، لطفا مجددا بررسی فرمائید." };
        var token = JsonSerializer.Deserialize<TokenResponse>(response);
        token.IsShahrzad = true;
        return token;
    }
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

    public bool IsShahrzad { get; set; }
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




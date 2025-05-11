
using System.Net;

namespace sportOnline.Infrastructure
{
    public class UseContext
    {
        private readonly IHttpContextAccessor _httpContextAccessor;
        public UseContext(IHttpContextAccessor httpContextAccessor)
        {
            _httpContextAccessor = httpContextAccessor;
        }
        public string? GetTokenHeader()
        {
            var accessToken = _httpContextAccessor.HttpContext.Request.Headers["Authorization"];
            if (!string.IsNullOrEmpty(accessToken))
            {
                var token = accessToken.ToString().Replace("Bearer ", "");
                return token;
            }
            return null;
        }
        //public string GetUserIp()
        //{
        //    IPAddress remoteIpAddress = HttpContext.Connection.RemoteIpAddress;
        //    string ipAddress = remoteIpAddress.MapToIPv4().ToString();

        //}
        public Uri GetUserUrl()
        {
            var url = _httpContextAccessor.HttpContext.Request.Host.Value;
            var request = _httpContextAccessor.HttpContext.Request;
            UriBuilder uriBuilder = new UriBuilder();
            uriBuilder.Path = request.Path.ToString();
            uriBuilder.Query = request.QueryString.ToString();
            return uriBuilder.Uri;
           // return url;
        }

        //public long GetUserId()
        //{
        //    string? token = GetTokenHeader();
        //    if (!string.IsNullOrEmpty(token))
        //    {
        //        return TokenManager.GetTokenUserId(token).ChangeType<long>();
        //    }
        //    return 0;
        //}
    }
}

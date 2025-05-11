using Microsoft.IdentityModel.Tokens;
using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Text;

namespace sportOnline.InfraStructure
{
    public class TokenManager
    {
        const string security = "e1cf3e31-3bbf-4b0b-840b-04c52a2b8e5dMqtQVenVg02JvqrvyUEKMQ==";
        public static string CreateToken(string hash)
        {
            DateTime issuedAt = DateTime.Now;
            DateTime expires = DateTime.Now.AddHours(5);

            var tokenHandler = new JwtSecurityTokenHandler();

            ClaimsIdentity claimsIdentity = new ClaimsIdentity(new[]
            {
                new Claim(ClaimTypes.Hash, hash),
            });
            var securityKey = new SymmetricSecurityKey(Encoding.Default.GetBytes(security));
            var signingCredentials = new SigningCredentials(securityKey, SecurityAlgorithms.HmacSha256Signature);

            //create the jwt
            var token = (JwtSecurityToken)tokenHandler.CreateJwtSecurityToken(issuer: "http://localhost:3000", audience: "http://localhost:3000", subject: claimsIdentity, notBefore: issuedAt, expires: expires, signingCredentials: signingCredentials);
            var tokenString = tokenHandler.WriteToken(token);
            return tokenString;
        }
        public static string GetTokenUserName(string? token)
        {
            var handler = new JwtSecurityTokenHandler();
            if (string.IsNullOrEmpty(token)) return null;
            var tokenRead = handler.ReadToken(token) as JwtSecurityToken;
            var userName = tokenRead.Claims.FirstOrDefault()?.Value;
            return userName!;
        }
        public static string GetTokenUserId(string? token)
        {
            var handler = new JwtSecurityTokenHandler();
            if (string.IsNullOrEmpty(token)) return null;
            var tokenRead = handler.ReadToken(token) as JwtSecurityToken;
            var userName = tokenRead.Claims.ToList()[2].Value;
            return userName!;
        }
        public string ValidateJwtToken(string token)
        {
            var tokenHandler = new JwtSecurityTokenHandler();
            var key = Encoding.ASCII.GetBytes(security);
            try
            {
                tokenHandler.ValidateToken(token, new TokenValidationParameters
                {
                    ValidateIssuerSigningKey = true,
                    IssuerSigningKey = new SymmetricSecurityKey(key),
                    ValidateIssuer = false,
                    ValidateAudience = false,
                    ClockSkew = TimeSpan.Zero
                }, out SecurityToken validatedToken);
                var jwtToken = (JwtSecurityToken)validatedToken;
                var name = jwtToken.Claims.First(x => x.Type == "Name").Value;
                return name;
            }
            catch
            {
                return null;
            }
        }
    }
}

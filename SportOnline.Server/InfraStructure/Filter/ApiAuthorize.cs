using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.Filters;
using System.IdentityModel.Tokens.Jwt;

namespace sportOnline.Infrastructure.Filter
{
    [AttributeUsage(AttributeTargets.Class | AttributeTargets.Method)]
    public class ApiAuthorizeAttribute : Attribute, IAuthorizationFilter
    {
        public void OnAuthorization(AuthorizationFilterContext context)
        {
            if (Authorize(context))
            {
                return;
            }
            else
                HandleUnauthorizedRequest(context);
        }

        protected void HandleUnauthorizedRequest(AuthorizationFilterContext actionContext)
        {
            if (actionContext == null)
                throw new ArgumentNullException("actionContext", "Null actionContext");
            actionContext.Result = new JsonResult(new { message = "Unauthorized", StatusCode = StatusCodes.Status401Unauthorized });
        }

        private bool Authorize(AuthorizationFilterContext actionContext)
        {
            try
            {
                var auth = actionContext.HttpContext.Request.Headers["Authorization"];
                if (auth.Count <= 0)
                    return false;
                var authenticationString = auth.ToString().Replace("Bearer ", "");
                var handler = new JwtSecurityTokenHandler();
                if (authenticationString == "undefined")
                    return false;
                var tokenRead = handler.ReadToken(authenticationString) as JwtSecurityToken;
                return tokenRead.ValidTo > DateTime.Now;
            }
            catch (Exception ex)
            {
                return false;
            }
        }

    }
}

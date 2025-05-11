using Microsoft.AspNetCore.Diagnostics;
using Microsoft.AspNetCore.Mvc;
using sportOnline.Infrastructure;

namespace SportOnline.Server.Controllers
{
    [ApiController]
    [Route("error")]
    [ApiExplorerSettings(IgnoreApi = true)]
    public class ErrorController : BaseController
    {
        // مدیریت خطاهای عمومی
        [Route("")]
        public JsonResult GeneralError()
        {
            var exception = HttpContext.Features.Get<IExceptionHandlerFeature>()?.Error;

            return new JsonResult(new
            {
                Title = "An unexpected error occurred.",
                StatusCode = 500,
                Detail = exception?.Message
            })
            {
                StatusCode = 500
            };
        }

        // مدیریت خطاهای خاص بر اساس کد وضعیت
        [Route("{statusCode}")]
        public JsonResult HandleErrorCode(int statusCode)
        {
            var message = statusCode switch
            {
                404 => "The requested resource was not found.",
                403 => "Access forbidden.",
                500 => "Internal server error.",
                _ => "An unexpected error occurred."
            };

            return new JsonResult(new
            {
                Title = message,
                StatusCode = statusCode
            })
            {
                StatusCode = statusCode
            };
        }
    }
}

using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.EntityFrameworkCore;
using Microsoft.IdentityModel.Tokens;
using SportOnline.Server.Models;

var builder = WebApplication.CreateBuilder(args);
var configuration = builder.Configuration;

// تنظیمات DbContext
builder.Services.AddDbContext<SportTotalContext>(options =>
    options.UseSqlServer(configuration.GetConnectionString("SqlServerConnection")));

// افزودن سرویس‌های مورد نیاز
builder.Services.AddHttpClient();
builder.Services.AddControllers();
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen(c => { });

builder.Services.AddSwaggerGen();

// تنظیمات لاگینگ
builder.Services.AddLogging(loggingBuilder =>
{
    loggingBuilder.ClearProviders();
    loggingBuilder.AddConsole(); // افزودن لاگ به کنسول
});

// تنظیمات JWT Authentication
builder.Services.AddAuthentication(JwtBearerDefaults.AuthenticationScheme).AddJwtBearer(options =>
{
    options.UseSecurityTokenValidators = false;
    options.TokenValidationParameters = new TokenValidationParameters
    {
        ValidateIssuerSigningKey = true,
        ValidateIssuer = false,
        ValidateAudience = false,
        ValidateLifetime = false,
    };
});

var app = builder.Build();

// تنظیم مدیریت خطاها برای تولید (Production)
if (!app.Environment.IsDevelopment())
{
    app.UseExceptionHandler("/error"); // هدایت خطاهای عمومی
    app.UseStatusCodePagesWithReExecute("/error/{0}"); // هدایت خطاهای خاص بر اساس کد وضعیت
    app.UseHsts();
}

// افزودن Middlewareها
app.UseDefaultFiles();
app.UseStaticFiles();
app.UseSwagger();
app.UseSwaggerUI();

// تنظیم CORS
app.UseCors(options =>
{
    options
        .AllowAnyOrigin()
        .AllowAnyHeader()
        .AllowAnyMethod();
});

// فعال‌سازی HTTPS
app.UseHttpsRedirection();

// فعال‌سازی Authentication و Authorization
app.UseAuthentication();
app.UseAuthorization();

// مسیرهای کنترلی
app.MapControllers();

// مدیریت fallback برای SPA
app.MapFallbackToFile("/index.html");

// اجرای برنامه
app.Run();

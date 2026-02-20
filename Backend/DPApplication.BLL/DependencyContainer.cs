using System;
using System.Collections.Generic;
using System.Linq;
using System.Security.Principal;
using System.Text;
using System.Text.Json;
using System.Threading.Tasks;
using DPApplication.BLL.Repository;
using DPApplication.BLL.Service;
using DPApplication.DAL.Data;
using DPApplication.DAL.UnitOFWork;
using Microsoft.AspNetCore.Authentication.Cookies;
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Logging;
using Microsoft.OpenApi.Models;
using Swashbuckle.AspNetCore.Filters;


namespace DPApplication.BLL
{
    public static class DependencyContainer
    {
        public static void RegisterContext(this IServiceCollection services, IConfiguration configuration)
        {

            services.AddDbContext<AppDbContext>(options =>
            {
                options.UseSqlServer(configuration.GetConnectionString("Local"));
            });

            services.AddScoped(typeof(IGenericRepository<>), typeof(GenericRepository<>));
            services.AddIdentityApiEndpoints<ApplicationUser>()
                    .AddRoles<IdentityRole<Guid>>()
                    .AddEntityFrameworkStores<AppDbContext>()
                    .AddDefaultTokenProviders();
        }
       
        public static void RegisterAccountProjectService(this IServiceCollection services, IConfiguration configuration)
        {
            services.AddScoped<IAuth, AuthImplementation>();
            services.AddScoped<IDoctor, DoctorImplementation>();
            services.AddScoped<IPatient, PatientImplementation>();
            services.AddScoped<IAppointment, AppointmentService>();
            services.AddScoped<IMedical, MedicalImplementation>();

            services.AddControllers();
            services.AddEndpointsApiExplorer();
            services.AddAuthorization();
            services.AddCors();

            services.AddAuthentication(options =>
            {
                options.DefaultAuthenticateScheme = JwtBearerDefaults.AuthenticationScheme;
                options.DefaultChallengeScheme = JwtBearerDefaults.AuthenticationScheme;
            })
            .AddJwtBearer(options =>
            {
                options.TokenValidationParameters = new Microsoft.IdentityModel.Tokens.TokenValidationParameters
                {
                    ValidateIssuer = true,
                    ValidateAudience = true,
                    ValidateLifetime = true,
                    ValidateIssuerSigningKey = true,
                    ValidIssuer = configuration["Authentication:Jwt:Issuer"],
                    ValidAudience = configuration["Authentication:Jwt:Audience"],
                    IssuerSigningKey = new Microsoft.IdentityModel.Tokens.SymmetricSecurityKey(
                        Encoding.UTF8.GetBytes(configuration["Authentication:Jwt:Key"]))
                };

                // Custom responses for 401 / 403
                options.Events = new JwtBearerEvents
                {
                    OnChallenge = context =>
                    {
                        // Skip default 400 response
                        context.HandleResponse();
                        context.Response.StatusCode = 401;
                        context.Response.ContentType = "application/json";

                        var result = JsonSerializer.Serialize(new
                        {
                            IsSucced = false,
                            ErrorMessage = "Authentication token is missing or invalid."
                        });

                        return context.Response.WriteAsync(result);
                    },
                    OnForbidden = context =>
                    {
                        context.Response.StatusCode = 403;
                        context.Response.ContentType = "application/json";

                        var result = JsonSerializer.Serialize(new
                        {
                            IsSucced = false,
                            ErrorMessage = "You do not have permission to access this resource."
                        });

                        return context.Response.WriteAsync(result);
                    }
                };
            });

            services.AddSwaggerGen(option =>
            {
                option.AddSecurityDefinition("oauth2", new Microsoft.OpenApi.Models.OpenApiSecurityScheme
                {
                    In = Microsoft.OpenApi.Models.ParameterLocation.Header,
                    Name = "Authorization",
                    Type = SecuritySchemeType.ApiKey
                });
                option.OperationFilter<SecurityRequirementsOperationFilter>();
            });
        }
    }
}

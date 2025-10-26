using backend.Data;
using Microsoft.EntityFrameworkCore;
using Scalar.AspNetCore;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddOpenApi();

builder.Services.AddDbContext<AppDbContext>(options =>
{
    var connectionString = builder.Configuration.GetConnectionString("Neon");
    options.UseNpgsql(connectionString);
});

var app = builder.Build();

using (var scope = app.Services.CreateScope())
{
    var dbContext = scope.ServiceProvider.GetRequiredService<AppDbContext>();
    dbContext.Database.Migrate();
    TenantSeeder.Seed(dbContext);
}

app.MapOpenApi();
app.MapScalarApiReference();

app.UseHttpsRedirection();

app.MapGet("/", () => "Hello World!");

app.MapGet("/tenants", async (AppDbContext dbContext) =>
{
    return await dbContext.Tenants.ToListAsync();
});

app.MapGet("/tenants/{subdomain}", async (string subdomain, AppDbContext dbContext) =>
{
    var tenant = await dbContext.Tenants
        .FirstOrDefaultAsync(t => t.SubDomain == subdomain);

    return tenant is not null ? Results.Ok(tenant) : Results.NotFound();
});

app.Run();
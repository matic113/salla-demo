using backend.Data.Models;

namespace backend.Data;

public class TenantSeeder
{
    public static void Seed(AppDbContext dbContext)
    {
        if (!dbContext.Tenants.Any())
        {
            dbContext.Tenants.AddRange(
                new Tenant
                {
                    Id = Guid.NewGuid(),
                    SubDomain = "beekeeper",
                    ShopName = "Honey Shop",
                    Settings = new Dictionary<string, string>
                    {
                        { "background-color", "#FFD700" },
                        { "foreground-color", "#3D2B1F" },
                        { "logo-url", "https://example.com/logo.png" },
                        { "custom-message", "Welcome to Honey Shop!" }
                    }
                },
                new Tenant
                {
                    Id = Guid.NewGuid(),
                    SubDomain = "techworld",
                    ShopName = "Tech World",
                    Settings = new Dictionary<string, string>
                    {
                        { "background-color", "#0A2540" },
                        { "foreground-color", "#FFFFFF" },
                        { "logo-url", "https://example.com/techlogo.png" },
                        { "custom-message", "Welcome to Tech World!" }
                    }
                }
            );

            dbContext.SaveChanges();
        }
    }
}

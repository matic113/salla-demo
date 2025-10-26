namespace backend.Data.Models;

public class Tenant
{
    public Guid Id { get; set; }
    public required string SubDomain { get; set; }
    public required string ShopName { get; set; }
    public required Dictionary<string, string> Settings { get; set; }
}

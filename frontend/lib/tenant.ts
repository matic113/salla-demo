export interface TenantData {
  id: string;
  subDomain: string;
  shopName: string;
  settings: {
    "logo-url": string;
    "custom-message": string;
    "background-color": string;
    "foreground-color": string;
    [key: string]: string;
  };
}

export async function fetchTenant(subdomain: string): Promise<TenantData | null> {
  try {
    const backendUrl = process.env.BACKEND_URL;
    const response = await fetch(
      `${backendUrl}/tenants/${subdomain}`,
      {
        cache: "no-store",
      }
    );

    if (!response.ok) {
      return null;
    }

    return response.json();
  } catch (error) {
    console.error("Error fetching tenant:", error);
    return null;
  }
}

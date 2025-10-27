"use client";

import { useTenant } from "@/lib/tenant-context";

export default function Home() {
  const { tenant, error } = useTenant();

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-red-600 mb-4">
            Tenant not found
          </h1>
          <p className="text-gray-600">
            The requested subdomain does not exist.
          </p>
        </div>
      </div>
    );
  }

  if (!tenant) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-gray-600">Loading...</h1>
        </div>
      </div>
    );
  }

  const bgColor = tenant.settings["background-color"] || "#ffffff";
  const fgColor = tenant.settings["foreground-color"] || "#000000";

  return (
    <div
      className="min-h-screen flex items-center justify-center p-4 transition-colors"
      style={{
        backgroundColor: bgColor,
        color: fgColor,
      }}
    >
      <div className="max-w-2xl w-full">
        <div className="text-center mb-8">
          {tenant.settings["logo-url"] && (
            <img
              src={tenant.settings["logo-url"]}
              alt={tenant.shopName}
              className="h-24 w-24 object-contain mx-auto mb-4"
            />
          )}
          <h1 className="text-4xl font-bold mb-4">{tenant.shopName}</h1>
        </div>

        <div
          className="p-8 rounded-lg backdrop-blur-sm"
          style={{
            backgroundColor: `${bgColor}99`,
            border: `2px solid ${fgColor}`,
          }}
        >
          <p className="text-xl mb-6 text-center">
            {tenant.settings["custom-message"]}
          </p>

          <div className="space-y-4">
            <div>
              <h2 className="text-lg font-semibold mb-2">Tenant Details</h2>
              <ul className="space-y-2 opacity-90">
                <li>
                  <span className="font-medium">ID:</span> {tenant.id}
                </li>
                <li>
                  <span className="font-medium">Subdomain:</span>{" "}
                  {tenant.subDomain}
                </li>
                <li>
                  <span className="font-medium">Shop Name:</span>{" "}
                  {tenant.shopName}
                </li>
              </ul>
            </div>

            <div>
              <h2 className="text-lg font-semibold mb-2">Settings</h2>
              <div className="space-y-2 opacity-90 text-sm">
                <div>
                  <span className="font-medium">Background Color:</span>{" "}
                  {tenant.settings["background-color"]}
                </div>
                <div>
                  <span className="font-medium">Foreground Color:</span>{" "}
                  {tenant.settings["foreground-color"]}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

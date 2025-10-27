"use client";

import React, { createContext, useContext, ReactNode } from "react";
import type { TenantData } from "@/lib/tenant";

interface TenantContextType {
  tenant: TenantData | null;
  loading: boolean;
  error: string | null;
}

const TenantContext = createContext<TenantContextType | undefined>(undefined);

export function TenantProvider({
  children,
  tenant,
  loading,
  error,
}: {
  children: ReactNode;
  tenant: TenantData | null;
  loading: boolean;
  error: string | null;
}) {
  return (
    <TenantContext.Provider value={{ tenant, loading, error }}>
      {children}
    </TenantContext.Provider>
  );
}

export function useTenant() {
  const context = useContext(TenantContext);
  if (context === undefined) {
    throw new Error("useTenant must be used within TenantProvider");
  }
  return context;
}

import { BRAND_CONFIG, getBackendCapabilities } from '../config/brand';
import type { CustomerProfile } from '../types';

export function isAuthConfigured(): boolean {
  return getBackendCapabilities().authentication;
}

export async function signInCustomer(
  email: string,
  password: string,
): Promise<{ customer: CustomerProfile } | { unconfigured: true }> {
  if (!BRAND_CONFIG.integrations.authEndpoint) {
    return { unconfigured: true };
  }
  const res = await fetch(`${BRAND_CONFIG.integrations.authEndpoint}/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({ email, password }),
  });
  if (!res.ok) {
    throw new Error('Authentication failed');
  }
  return (await res.json()) as { customer: CustomerProfile };
}

export async function registerCustomer(
  payload: Omit<CustomerProfile, 'id'> & { password: string },
): Promise<{ customer: CustomerProfile } | { unconfigured: true }> {
  if (!BRAND_CONFIG.integrations.authEndpoint) {
    return { unconfigured: true };
  }
  const res = await fetch(`${BRAND_CONFIG.integrations.authEndpoint}/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify(payload),
  });
  if (!res.ok) {
    throw new Error('Registration failed');
  }
  return (await res.json()) as { customer: CustomerProfile };
}

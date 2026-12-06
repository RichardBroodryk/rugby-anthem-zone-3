// =====================================================
// RAZ INTERNATIONAL — PRODUCT SETTINGS
// One place for the name, price and free taster anthems.
// The price shown here must match the Paddle price
// (PADDLE_PRICE_RAZ on the backend).
// =====================================================

import { getToken, getStoredTier } from "../services/auth";

export const PRODUCT_NAME = "RAZ International";
export const PRODUCT_TAGLINE = "Men's international rugby — Tier 1 and Tier 2";
export const PRICE = "$4.99";
export const PRICE_NOTE = "Once-off payment · no subscription";
export const TRAZ_URL = "https://www.t-raz.co.za";

// Anthems anyone can open without an account (the free taster).
export const FREE_ANTHEMS = ["south-africa", "new-zealand", "australia"];

export function hasPaidAccess(): boolean {
  return Boolean(getToken()) && getStoredTier() === "active";
}

export function isFreeAnthem(nationId?: string): boolean {
  return Boolean(nationId && FREE_ANTHEMS.includes(nationId));
}

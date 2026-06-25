import { Request, Response } from "express";

// PayPal SDK (@paypal/paypal-server-sdk) removed — dependency blocked by security policy.
// PayPal payments are disabled until the SDK can be reinstalled.

const { PAYPAL_CLIENT_ID, PAYPAL_CLIENT_SECRET } = process.env;

if (!PAYPAL_CLIENT_ID || !PAYPAL_CLIENT_SECRET) {
  console.warn("PayPal credentials not configured - payment functionality will be disabled");
} else {
  console.warn("PayPal credentials found but SDK is unavailable - payment functionality disabled");
}

export const ordersController = null;

export async function getClientToken() {
  throw new Error("PayPal not configured - payment functionality disabled");
}

export async function createPaypalOrder(req: Request, res: Response) {
  return res.status(503).json({ error: "PayPal payment system not configured" });
}

export async function capturePaypalOrder(req: Request, res: Response) {
  return res.status(503).json({ error: "PayPal payment system not configured" });
}

export async function verifyPaypalTransaction(orderID: string) {
  console.error("PayPal not configured - cannot verify transaction");
  return false;
}

export async function loadPaypalDefault(req: Request, res: Response) {
  return res.status(503).json({ error: "PayPal payment system not configured" });
}

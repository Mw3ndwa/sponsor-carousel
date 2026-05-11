"use server";

import { PAYSTACK_CURRENT_SECRET_KEY, paystackUrl } from "@/config";

export interface VerifyResponse {
  status: boolean;
  data?: {
    status: "success" | "error";
  };
}

export async function VerifyPayment(ref: string): Promise<boolean> {
  const secretKey = PAYSTACK_CURRENT_SECRET_KEY;
  try {
    if (!secretKey) {
      throw new Error("Secret key is not provided");
    }

    const res = await fetch(`${paystackUrl}/verify/${ref}`, {
      method: "GET",
      headers: {
        Authorization: `Bearer ${secretKey}`,
        "Content-Type": "application/json",
      },
    });

    const data = await res.json();
    console.log(data);

    if (!data.status) throw new Error("Payment verification failed");

    if (data.data?.status === "success") return true;
    throw new Error("Payment verification failed");
  } catch (error) {
    console.error(`Error verifying payment with refrence ${ref}`, error);
    return false;
  }
}

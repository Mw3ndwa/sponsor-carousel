"use server";

import { BASE_URL, PAYSTACK_CURRENT_SECRET_KEY, paystackUrl } from "@/config";
import { getEventById } from "@/content/queries";
import { buyTicketFormdata, buyTicketSchema } from "@/schema";
import { PaystackResponse } from "@/types";

type buyTicketResponse = {
  status: "success" | "error";
  body: {
    message: string;
    authorizationUrl?: string;
  };
};

export async function buyTicketAction(
  data: buyTicketFormdata,
  eventId: number
): Promise<buyTicketResponse> {
  const validatedData = buyTicketSchema.safeParse(data);
  const secretKey = PAYSTACK_CURRENT_SECRET_KEY;

  try {
    if (!validatedData.success) {
      throw new Error("Invalid data");
    }
    if (!secretKey) {
      throw new Error("Invalid secret key");
    }

    const {
      guardianFullName,
      guardianPhoneNumber,
      guardianEmail,
      numberOfTickets,
      participants,
    } = validatedData.data;

    const event = await getEventById(eventId);

    if (!event) {
      throw new Error("Event not found");
    }
    const postData = {
      email: guardianEmail,
      amount: event.price * numberOfTickets * 100,
      currency: event.currency,
      callback_url: `${BASE_URL}/our-events/${eventId}/verify`,
      metadata: {
        custom_fields: [
          {
            display_name: "Guardian's Full Name",
            variable_name: "guardianFullName",
            value: guardianFullName,
          },
          {
            display_name: "Guardian's Phone Number",
            variable_name: "guardianPhoneNumber",
            value: guardianPhoneNumber,
          },
          {
            display_name: "Guardian's Email",
            variable_name: "guardianEmail",
            value: guardianEmail,
          },
          ...participants.map((participant, index) => ({
            display_name: `Participant ${index + 1} Full Name + Phone Number`,
            variable_name: `participant_${index + 1}`,
            value:
              "Name: " +
              participant.participantFullName +
              ", Phone Number: " +
              participant.participantPhoneNumber,
          })),
        ],
      },
    };

    const res = await fetch(`${paystackUrl}/initialize`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${secretKey}`,
      },
      body: JSON.stringify(postData),
    });

    const response: PaystackResponse = await res.json();

    if (!response.status) {
      console.error(response);
      throw new Error("Payment initiation failed");
    }

    return {
      status: "success",
      body: {
        message: "Payment Initiated",
        authorizationUrl: response.data.authorization_url,
      },
    };
  } catch (e) {
    console.error("Failed to buy tickets.", e);
    return {
      status: "error",
      body: {
        message: "Failed to buy ticket, try again later",
      },
    };
  }
}

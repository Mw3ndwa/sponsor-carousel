"use server";

import { BASE_URL, PAYSTACK_CURRENT_SECRET_KEY, paystackUrl } from "@/config";
import { getEventById } from "@/content/queries";
import { sponsorFormdata, sponsorSchema } from "@/schema";
import { PaystackResponse } from "@/types";

type SponsorResponse = {
  status: "success" | "error";
  body: {
    message: string;
    authorizationUrl?: string;
  };
};

export async function sponsorTicketAction(
  data: sponsorFormdata
): Promise<SponsorResponse> {
  const validatedData = sponsorSchema.safeParse(data);
  const secretKey = PAYSTACK_CURRENT_SECRET_KEY;

  try {
    if (!validatedData.success) {
      throw new Error("Invalid data");
    }
    if (!secretKey) {
      throw new Error("Secret key is not provided");
    }

    const { fullName, email, phone, eventId, numberOfParticipants } =
      validatedData.data;

    const event = await getEventById(eventId);

    if (!event) {
      throw new Error("Event not found");
    }

    const postData = {
      email,
      amount: event.price * numberOfParticipants * 100, //convert to kobo
      currency: event.currency,
      callback_url: BASE_URL + "/success",
      metadata: {
        custom_fields: [
          {
            display_name: "Full Name",
            variable_name: "fullname",
            value: fullName,
          },
          {
            display_name: "Phone Number",
            variable_name: "phone",
            value: phone,
          },
          {
            display_name: "Event Name",
            variable_name: "Event Name",
            value: event.title,
          },
          {
            display_name: "Number of Participants",
            variable_name: "Number of Participants",
            value: numberOfParticipants,
          },
        ],
      },
    };

    const res = await fetch(`${paystackUrl}/initialize`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${secretKey}`,
        "Content-Type": "application/json",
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
        message: "Payment initiated",
        authorizationUrl: response.data.authorization_url,
      },
    };
  } catch (error) {
    console.log("Error During Sponsoring", error);
    return {
      status: "error",
      body: {
        message: "An error occurred. Please try again later.",
      },
    };
  }
}

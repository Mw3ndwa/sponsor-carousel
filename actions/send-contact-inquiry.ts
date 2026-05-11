"use server";
import { contactFormdata, contactSchema } from "@/schema";
import { sendMail } from "./send-mail";
import { EMAIL_TO } from "@/config";
import { contactTemplate } from "@/emails/contact";

export async function sendContactInquiry(
  data: contactFormdata
): Promise<boolean> {
  try {
    const validatedData = contactSchema.safeParse(data);

    if (!validatedData.success) throw new Error("Validation Error");
    if (!EMAIL_TO) throw new Error("Email Error, Please contact the admin");

    const { name, email, subject, phone, message } = validatedData.data;
    const res = await sendMail({
      emails: [EMAIL_TO],
      subject: subject,
      html: contactTemplate({
        name: name,
        email: email,
        phone: phone,
        message: message,
      }),
    });

    return res;
  } catch (error) {
    console.error("Sending contact emails", error);
    return false;
  }
}

"use server";
import {
  EMAIL_FROM,
  EMAIL_HOST,
  EMAIL_PASSWORD,
  EMAIL_PORT,
  EMAIL_USER,
} from "@/config";
import nodemailer from "nodemailer";
import SMTPTransport from "nodemailer/lib/smtp-transport";

interface Props {
  emails: string[];
  subject: string;
  html: string;
}

const transport = nodemailer.createTransport({
  host: EMAIL_HOST,
  port: EMAIL_PORT,
  secure: false,
  from: EMAIL_FROM,
  auth: {
    user: EMAIL_USER,
    pass: EMAIL_PASSWORD,
  },
} as SMTPTransport.Options);

export async function sendMail({
  emails,
  subject,
  html,
}: Props): Promise<boolean> {
  try {
    await transport.sendMail({
      from: EMAIL_FROM,
      to: emails,
      subject,
      html: html,
    });

    return true;
  } catch (error) {
    console.error("Sending emails Erorr", error);
    return false;
  }
}

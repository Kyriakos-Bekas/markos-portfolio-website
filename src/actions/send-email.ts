"use server";

import React from "react";
import { Resend } from "resend";
import { z } from "zod";
import { getErrorMessage } from "~/src/lib/utils";
import ContactFormEmail from "~/src/email/contact-form-email";

const { RECEIPIENT_EMAIL, RESEND_API_KEY, FROM_EMAIL } = process.env;

const resend = new Resend(RESEND_API_KEY);

const schema = z.object({
  email: z.email({ message: "Invalid email address" }),
  message: z
    .string()
    .min(1, { message: "Message is required" })
    .max(500, { message: "Message cannot exceed 500 characters" }),
});

export const sendEmail = async (formData: FormData) => {
  const validatedFields = schema.safeParse({
    email: formData.get("email"),
    message: formData.get("message"),
  });

  // Return early if the form data is invalid
  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.issues.map((issue) => issue.message),
    };
  }

  try {
    const { email, message } = validatedFields.data;

    const data = await resend.emails.send({
      from: FROM_EMAIL ?? "Contact Form <onboarding@resend.dev>",
      to: [RECEIPIENT_EMAIL!],
      subject: "Message from contact form",
      replyTo: email,
      react: React.createElement(ContactFormEmail, {
        senderEmail: email,
        message,
      }),
    });

    return { data };
  } catch (error: unknown) {
    return {
      error: getErrorMessage(error),
    };
  }
};

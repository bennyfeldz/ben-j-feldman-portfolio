"use server";

import { createHash } from "node:crypto";
import { headers } from "next/headers";
import { Resend } from "resend";

import { getContact, MESSAGE_LIMIT } from "@/lib/contact";
import { isOverLimit } from "@/lib/rate-limit";
import { client } from "@/sanity/lib/client";
import { SITE_SETTINGS_QUERY } from "@/sanity/lib/queries";

type Fields = { name: string; email: string; phone: string; message: string };

export type ContactState = {
  status: "idle" | "sent" | "invalid" | "limited" | "failed";
  values?: Fields;
  errors?: Partial<Fields>;
};

const TEMPLATE = "portfolio-contact";
const SENDER = "Portfolio Website Contact Form <no-reply@benjfeldman.com>";
// Resend's limit for one template value.
const TEMPLATE_VALUE_LIMIT = 2000;

const read = (form: FormData, field: string) => {
  const value = form.get(field);
  return typeof value === "string" ? value.trim() : "";
};

const toHtml = (text: string) =>
  text.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replace(/\r?\n/g, "<br>");

// Vercel sets this header itself, so visitors can't fake it.
async function visitorAddress() {
  return (await headers()).get("x-forwarded-for")?.split(",")[0].trim() || "unknown";
}

function findErrors({ name, email, phone, message }: Fields) {
  const errors: Partial<Fields> = {};
  if (!name || name.length > 100) errors.name = "Add your name.";
  if (!/^[^\s@<>"]+@[^\s@<>"]+\.[^\s@<>"]+$/.test(email) || email.length > 254) {
    errors.email = "Add an email address I can reply to.";
  }
  if (phone && (phone.length > 40 || !/^[^<>&]*$/.test(phone) || phone.replace(/\D/g, "").length < 7)) {
    errors.phone = "Check your phone number, or leave it blank.";
  }
  if (!message) errors.message = "Write a message.";
  else if (message.length > MESSAGE_LIMIT || toHtml(message).length > TEMPLATE_VALUE_LIMIT) {
    errors.message = "That's a little long. Try shortening it.";
  }
  return errors;
}

/** Emails a contact form message to the address in the Studio. */
export async function sendMessage(_previous: ContactState, form: FormData): Promise<ContactState> {
  // People can't see this field, so only bots fill it in.
  if (read(form, "topic")) return { status: "sent" };

  const values = {
    name: read(form, "name")
      .replace(/[<>\s]+/g, " ")
      .trim(),
    email: read(form, "email"),
    phone: read(form, "phone"),
    message: read(form, "message").replaceAll("\r\n", "\n"),
  };
  const errors = findErrors(values);
  if (Object.keys(errors).length > 0) return { status: "invalid", values, errors };
  if (isOverLimit(await visitorAddress())) return { status: "limited", values };

  try {
    const contact = getContact(await client.fetch(SITE_SETTINGS_QUERY));
    if (!contact) throw new Error("No email is set in the Studio.");

    const payload = {
      from: SENDER,
      to: process.env.CONTACT_FORM_RECIPIENT || contact.email,
      replyTo: values.email,
      template: {
        id: TEMPLATE,
        variables: {
          SENDER_NAME: values.name,
          SENDER_EMAIL: values.email,
          MESSAGE: toHtml(values.message),
          ...(values.phone && { SENDER_PHONE: values.phone }),
        },
      },
    };
    const { error } = await new Resend(process.env.RESEND_API_KEY).emails.send(payload, {
      // Stops a repeated click or retry from sending the same message twice.
      idempotencyKey: `contact/${createHash("sha256").update(JSON.stringify(payload)).digest("hex")}`,
    });
    if (error) throw new Error(error.message);
  } catch (error) {
    console.error("Contact form message not sent:", error);
    return { status: "failed", values };
  }

  return { status: "sent" };
}

"use client";

import { useActionState } from "react";

import { sendMessage } from "@/app/contact/actions";
import { MESSAGE_LIMIT } from "@/lib/contact";
import { FILL_LINK } from "@/lib/styles";

type FieldProps = {
  name: string;
  label: string;
  isOptional?: boolean;
  error?: string;
  children: (props: ControlProps) => React.ReactNode;
};
type ControlProps = {
  id: string;
  name: string;
  required: boolean;
  "aria-invalid"?: true;
  "aria-describedby"?: string;
  className: string;
};

const CONTROL = "block w-full rounded-none border-b-[3px] border-(--bar) bg-transparent py-2 text-lg";

function Field({ name, label, isOptional = false, error, children }: FieldProps) {
  const errorId = `${name}-error`;

  return (
    <div>
      <label htmlFor={name} className="text-lg font-semibold">
        {label}{" "}
        {isOptional ? (
          <span className="text-base font-normal">(optional)</span>
        ) : (
          <span aria-hidden className="text-xl leading-none font-bold text-(--bar)">
            *
          </span>
        )}
      </label>
      {children({
        id: name,
        name,
        required: !isOptional,
        "aria-invalid": error ? true : undefined,
        "aria-describedby": error ? errorId : undefined,
        className: CONTROL,
      })}
      {error && (
        <p id={errorId} className="mt-2 font-semibold">
          {error}
        </p>
      )}
    </div>
  );
}

const focusOnShow = (element: HTMLElement | null) => element?.focus();

/** The form that emails a message from a visitor. */
export function ContactForm({ email }: { email: string }) {
  const [{ status, values, errors }, action, isSending] = useActionState(sendMessage, { status: "idle" });

  if (status === "sent") {
    return (
      <div ref={focusOnShow} tabIndex={-1} className="outline-none">
        <h2 className="font-display text-5xl leading-none sm:text-6xl">Message sent</h2>
        <p className="mt-4 text-lg">Thanks for reaching out. I&apos;ll reply as soon as possible.</p>
      </div>
    );
  }

  return (
    <form action={action} className="grid gap-8">
      <Field name="name" label="Name" error={errors?.name}>
        {(props) => (
          <input {...props} placeholder="John Smith" autoComplete="name" maxLength={100} defaultValue={values?.name} />
        )}
      </Field>
      <div className="grid gap-8 sm:grid-cols-2">
        <Field name="email" label="Email" error={errors?.email}>
          {(props) => (
            <input
              {...props}
              placeholder="name@example.com"
              type="email"
              autoComplete="email"
              maxLength={254}
              defaultValue={values?.email}
            />
          )}
        </Field>
        <Field name="phone" label="Phone" isOptional error={errors?.phone}>
          {(props) => (
            <input
              {...props}
              placeholder="(123) 456-7890"
              type="tel"
              autoComplete="tel"
              maxLength={40}
              defaultValue={values?.phone}
            />
          )}
        </Field>
      </div>
      <Field name="message" label="Message" error={errors?.message}>
        {({ className, ...props }) => (
          <textarea
            {...props}
            placeholder="I have an inquiry about..."
            maxLength={MESSAGE_LIMIT}
            defaultValue={values?.message}
            className={`${className} field-sizing-content min-h-40 resize-none`}
          />
        )}
      </Field>
      <input name="topic" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />

      <div className="grid gap-4">
        <button
          type="submit"
          disabled={isSending}
          className={`${FILL_LINK} cursor-pointer disabled:cursor-wait max-sm:w-full sm:justify-self-start`}
        >
          {isSending ? "Sending…" : "Send message"}
        </button>
        {(status === "failed" || status === "limited") && !isSending && (
          <p role="alert" className="font-semibold">
            {status === "limited"
              ? "You've sent a few messages already. Try again in 10 minutes, or email me at"
              : "Your message didn't send. Try again, or email me at"}{" "}
            <a href={`mailto:${email}`} className="underline underline-offset-4">
              {email}
            </a>
            .
          </p>
        )}
      </div>
    </form>
  );
}

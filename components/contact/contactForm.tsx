"use client";

import { FormEvent, ReactNode, useState } from "react";
import CustomDropdown from "@/components/general/customDropdown";

const TOPICS = [
  { key: "order", label: "Order & Shipping Inquiry" },
  { key: "routine", label: "Skincare Routine Advice" },
  { key: "ingredients", label: "Ingredients" },
  { key: "returns", label: "Returns & Refunds" },
];

const EMPTY = { name: "", email: "", topic: "order", orderNumber: "", message: "" };
type Values = typeof EMPTY;
type Errors = Partial<Record<keyof Values, string>>;

function validate(values: Values): Errors {
  const errors: Errors = {};
  const name = values.name.trim();
  const email = values.email.trim();
  const orderNumber = values.orderNumber.trim();
  const message = values.message.trim();

  if (!name) errors.name = "Please enter your name.";
  else if (name.length < 2) errors.name = "Name must be at least 2 characters.";

  if (!email) errors.email = "Please enter your email.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) errors.email = "Enter a valid email address.";

  if (orderNumber && !/^#?SK-\d{4}-\d{4}$/i.test(orderNumber))
    errors.orderNumber = "Use the format #SK-2026-4819.";

  if (!message) errors.message = "Please write a message.";
  else if (message.length < 10) errors.message = "Message must be at least 10 characters.";

  return errors;
}

const inputClass =
  "mt-1 w-full border border-outline-variant bg-white px-3 py-2.5 text-base font-normal outline-none focus:border-primary aria-invalid:border-error sm:text-sm";

function Field({ label, error, id, children }: { label: string; error?: string; id: string; children: ReactNode }) {
  return (
    <div className="text-xs font-bold">
      <label className="text-text" htmlFor={id}>{label}</label>
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-1 font-normal text-error">
          {error}
        </p>
      )}
    </div>
  );
}

export default function ContactForm() {
  const [values, setValues] = useState<Values>(EMPTY);
  const [submitted, setSubmitted] = useState(false); 
  const [done, setDone] = useState(false);
  const errors: Errors = submitted ? validate(values) : {};

  const setValue = (key: keyof Values, value: string) => {
    setDone(false);
    setValues((current) => ({ ...current, [key]: value }));
  };

  const fieldProps = (key: keyof Values) => ({
    id: key,
    name: key,
    value: values[key],
    onChange: (e: { target: { value: string } }) => setValue(key, e.target.value),
    "aria-invalid": Boolean(errors[key]),
    "aria-describedby": errors[key] ? `${key}-error` : undefined,
    className: inputClass,
  });

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const found = Object.keys(validate(values));

    if (found.length) {
      setSubmitted(true);
      e.currentTarget.querySelector<HTMLElement>(`#${found[0]}`)?.focus();
      return;
    }

    // TODO: send `values` to your API
    setValues(EMPTY);
    setSubmitted(false);
    setDone(true);
  };

  return (
    <form noValidate onSubmit={handleSubmit} className="border border-outline-variant bg-white p-4 sm:p-6">
      <h2 className="font-display text-xl text-text">Send a Message</h2>

      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <Field id="name" label="Full Name" error={errors.name}>
          <input {...fieldProps("name")} autoComplete="name" placeholder="Priya Sharma" />
        </Field>
        <Field id="email" label="Email Address" error={errors.email}>
          <input {...fieldProps("email")} type="email" autoComplete="email" placeholder="priya@example.com" />
        </Field>
        <div className="text-xs font-bold">
          <span className="text-text">Topic</span>
          <div className="mt-1 [&_button[aria-expanded]]:h-11 sm:[&_button[aria-expanded]]:h-10.5">
            <CustomDropdown label="Select a topic" items={TOPICS} selectedKey={values.topic} onSelect={(key) => setValue("topic", key)} />
          </div>
        </div>
        <Field id="orderNumber" label="Order Number (Optional)" error={errors.orderNumber}>
          <input {...fieldProps("orderNumber")} placeholder="#SK-2026-4819" />
        </Field>
        <div className="sm:col-span-2">
          <Field id="message" label="Message" error={errors.message}>
            <textarea {...fieldProps("message")} rows={5} maxLength={1000} placeholder="Tell us how we can assist with your order or skincare routine…" />
          </Field>
          <p className="mt-1 text-right text-[11px] text-secondary">{values.message.length}/1000</p>
        </div>
      </div>

      <div className="mt-3 flex flex-col gap-3 sm:flex-row-reverse sm:items-center sm:justify-between">
        <button type="submit" className="cursor-pointer bg-primary px-6 py-3 text-xs font-bold text-white hover:bg-primary-container">
          Send Message
        </button>
        <p role="status" className="text-xs text-success">
          {done && "Thank you. Your message is ready to be sent."}
        </p>
      </div>
    </form>
  );
}
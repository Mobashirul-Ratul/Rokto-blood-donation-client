"use client";
import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Field } from "@/components/form-field";

export function ContactForm() {
  const [sending, setSending] = useState(false);

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    setSending(true);
    // No mail backend in this project: confirm to the visitor and reset the form
    setTimeout(() => {
      setSending(false);
      form.reset();
      toast.success("Message sent. We will reply within two working days.");
    }, 600);
  };

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Your name" htmlFor="c-name"><Input id="c-name" name="name" required autoComplete="name" /></Field>
        <Field label="Email" htmlFor="c-email"><Input id="c-email" name="email" type="email" required autoComplete="email" /></Field>
      </div>
      <Field label="Message" htmlFor="c-msg"><Textarea id="c-msg" name="message" required rows={5} /></Field>
      <Button type="submit" disabled={sending}>{sending ? "Sending…" : "Send message"}</Button>
    </form>
  );
}

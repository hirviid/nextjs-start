"use client";

import { Form, FormCheckbox, FormField, FormSelect } from "@/components/forms";
import { email, requiredString } from "@/lib/validations";
import { type ContactFormData, contactFormSchema } from "@/lib/validations/schemas";
import React, { useState } from "react";

const categoryOptions = [
  { value: "general", label: "General Inquiry" },
  { value: "support", label: "Technical Support" },
  { value: "sales", label: "Sales Question" },
  { value: "feedback", label: "Feedback" },
];

export function ContactForm() {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (data: ContactFormData) => {
    setLoading(true);
    setError(null);

    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 2000));

      console.log("Form submitted:", data);
      setSuccess(true);

      // Reset success message after 3 seconds
      setTimeout(() => setSuccess(false), 3000);
    } catch (err) {
      setError("Failed to send message. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const defaultValues: Partial<ContactFormData> = {
    name: "",
    email: "",
    subject: "",
    message: "",
    category: "general",
  };

  return (
    <Form
      schema={contactFormSchema}
      defaultValues={defaultValues}
      onSubmit={handleSubmit}
      title="Contact Us"
      description="Send us a message and we'll get back to you as soon as possible."
      submitLabel="Send Message"
      showReset
      loading={loading}
      error={error}
      success={success ? "Message sent successfully!" : null}
    >
      {(form) => (
        <>
          <FormField
            form={form}
            name="name"
            label="Full Name"
            placeholder="Enter your full name"
            validator={requiredString.min(2, "Name must be at least 2 characters")}
            required
          />

          <FormField
            form={form}
            name="email"
            label="Email Address"
            placeholder="Enter your email address"
            type="email"
            validator={email}
            required
          />

          <FormSelect
            form={form}
            name="category"
            label="Category"
            options={categoryOptions}
            validator={contactFormSchema.shape.category}
            required
          />

          <FormField
            form={form}
            name="subject"
            label="Subject"
            placeholder="Brief description of your inquiry"
            validator={requiredString.min(5, "Subject must be at least 5 characters")}
            required
          />

          <FormField
            form={form}
            name="message"
            label="Message"
            placeholder="Please provide details about your inquiry..."
            multiline
            rows={4}
            validator={requiredString.min(10, "Message must be at least 10 characters")}
            required
          />
        </>
      )}
    </Form>
  );
}

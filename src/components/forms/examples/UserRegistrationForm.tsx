"use client";

import { Form, FormCheckbox, FormField } from "@/components/forms";
import { email, password, positiveNumber, requiredString } from "@/lib/validations";
import { type UserRegistrationData, userRegistrationSchema } from "@/lib/validations/schemas";
import React, { useState } from "react";
import { z } from "zod";

export function UserRegistrationForm() {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (data: UserRegistrationData) => {
    setLoading(true);
    setError(null);

    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 2000));

      console.log("User registered:", data);
      setSuccess(true);

      // Reset success message after 3 seconds
      setTimeout(() => setSuccess(false), 3000);
    } catch (err) {
      setError("Registration failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const defaultValues: Partial<UserRegistrationData> = {
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    confirmPassword: "",
    phone: "",
    terms: false,
  };

  return (
    <Form
      schema={userRegistrationSchema}
      defaultValues={defaultValues}
      onSubmit={handleSubmit}
      title="Create Account"
      description="Join us today! Please fill out the form below to create your account."
      submitLabel="Create Account"
      showReset
      loading={loading}
      error={error}
      success={success ? "Account created successfully!" : null}
    >
      {(form) => (
        <>
          <FormField
            form={form}
            name="firstName"
            label="First Name"
            placeholder="Enter your first name"
            validator={requiredString.min(2, "First name must be at least 2 characters")}
            required
          />

          <FormField
            form={form}
            name="lastName"
            label="Last Name"
            placeholder="Enter your last name"
            validator={requiredString.min(2, "Last name must be at least 2 characters")}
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

          <FormField
            form={form}
            name="password"
            label="Password"
            placeholder="Create a strong password"
            type="password"
            validator={password}
            required
            helperText="Password must be at least 8 characters with uppercase, lowercase, and number"
          />

          <FormField
            form={form}
            name="confirmPassword"
            label="Confirm Password"
            placeholder="Confirm your password"
            type="password"
            validator={z.string().min(1, "Please confirm your password")}
            required
          />

          <FormField
            form={form}
            name="phone"
            label="Phone Number (Optional)"
            placeholder="+1234567890"
            type="tel"
          />

          <FormField
            form={form}
            name="age"
            label="Age (Optional)"
            placeholder="Enter your age"
            type="number"
            validator={positiveNumber.min(13, "Must be at least 13 years old").optional()}
          />

          <FormCheckbox
            form={form}
            name="terms"
            label="I agree to the Terms of Service and Privacy Policy"
            validator={z
              .boolean()
              .refine((val) => val === true, "You must accept the terms and conditions")}
            required
          />
        </>
      )}
    </Form>
  );
}

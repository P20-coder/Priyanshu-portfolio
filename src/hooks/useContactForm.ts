import { useState, type FormEvent } from "react";
import type { ContactFormData } from "@/types";
import { EmailConfigError, sendContactEmail } from "@/lib/emailjs";

type Status = "idle" | "submitting" | "success" | "error";

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate(data: ContactFormData): FormErrors {
  const errors: FormErrors = {};

  if (!data.name.trim()) errors.name = "Name is required.";
  else if (data.name.trim().length < 2) errors.name = "Name looks too short.";

  if (!data.email.trim()) errors.email = "Email is required.";
  else if (!EMAIL_REGEX.test(data.email.trim()))
    errors.email = "Enter a valid email address.";

  if (!data.message.trim()) errors.message = "Add a short message.";
  else if (data.message.trim().length < 10)
    errors.message = "Message should be at least 10 characters.";

  return errors;
}

export function useContactForm() {
  const [values, setValues] = useState<ContactFormData>({
    name: "",
    email: "",
    message: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [errorMessage, setErrorMessage] = useState<string>("");

  const handleChange = (field: keyof ContactFormData, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    const validationErrors = validate(values);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setStatus("submitting");
    setErrorMessage("");

    try {
      await sendContactEmail(values);
      setStatus("success");
      setValues({ name: "", email: "", message: "" });
    } catch (err) {
      setStatus("error");
      setErrorMessage(
        err instanceof EmailConfigError
          ? err.message
          : "Something went wrong sending your message. Please try again or email me directly."
      );
    }
  };

  return { values, errors, status, errorMessage, handleChange, handleSubmit };
}

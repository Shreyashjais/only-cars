
import { FieldValues, Path, RegisterOptions } from "react-hook-form";

export const createValidation = <
  TFieldValues extends FieldValues,
  TFieldName extends Path<TFieldValues>
>(
  rules: RegisterOptions<TFieldValues, TFieldName>
) => rules;



export const validationRules = {
  name: createValidation({
    required: "Name is required",
    validate: (value: string) => {
      const trimmed = value.trim();

      if (trimmed.length < 3) {
        return "Name must be at least 3 characters long";
      }

      if (!/^[a-zA-Z\s]+$/.test(trimmed)) {
        return "Name can only contain letters and spaces";
      }

      return true;
    },
  }),

  key: createValidation({
    required: "Key is required",
  }),

  message: createValidation({
    required: "Message is required",
    minLength: {
      value: 10,
      message: "Message must be at least 10 characters long",
    },
    pattern: {
      value: /^[A-Za-z][\s\S]*$/,
      message: "Message must start with an alphabet",
    },
  }),

  email: createValidation({
    required: "Email is required",
    pattern: {
      value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
      message: "Please enter a valid email address",
    },
  }),

  password: createValidation({
    required: "Password is required",
    minLength: {
      value: 8,
      message: "Password must be at least 8 characters long",
    },
    pattern: {
      value: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[A-Za-z\d@$!%*?&]{8,}$/,
      message:
        "Password must contain at least one uppercase letter, one lowercase letter, and one number",
    },
  }),

  phone: createValidation({
    required: "Phone number is required",
    pattern: {
      value: /^[0-9]+$/,
      message: "Please enter a valid phone number",
    },
    minLength: {
      value: 10,
      message: "Phone number must be 10 digits",
    },
    maxLength: {
      value: 10,
      message: "Phone number must be 10 digits",
    },
  }),
};
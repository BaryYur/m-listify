"use client";

import {
  type Control,
  Controller,
  type ControllerProps,
  type FieldValues,
  type Path,
} from "react-hook-form";

import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "@/components/ui";

import { AuthInput } from "./auth-input";
import { PasswordInput } from "./password-input";

type AuthTextFieldProps<T extends FieldValues> = {
  control: Control<T>;
  name: Path<T>;
  rules?: ControllerProps<T>["rules"];
  label: string;
  type?: "text" | "email" | "password";
  autoComplete?: string;
  placeholder?: string;
  description?: string;
};

export const AuthTextField = <T extends FieldValues>({
  control,
  name,
  rules,
  label,
  type = "text",
  autoComplete,
  placeholder,
  description,
}: AuthTextFieldProps<T>) => {
  const InputComponent = type === "password" ? PasswordInput : AuthInput;

  return (
    <Controller
      name={name}
      control={control}
      rules={rules}
      render={({ field, fieldState }) => {
        const errorId = `${name}-error`;
        const descriptionId = `${name}-description`;
        const showDescription = description && !fieldState.error;

        return (
          <Field data-invalid={fieldState.invalid} className="gap-1.5">
            <FieldLabel htmlFor={name} className="text-zinc-200">
              {label}
            </FieldLabel>
            <InputComponent
              {...field}
              id={name}
              type={type === "password" ? undefined : type}
              autoComplete={autoComplete}
              placeholder={placeholder}
              aria-invalid={fieldState.invalid}
              aria-describedby={
                fieldState.error
                  ? errorId
                  : showDescription
                    ? descriptionId
                    : undefined
              }
            />
            {showDescription && (
              <FieldDescription
                id={descriptionId}
                className="text-xs text-zinc-500"
              >
                {description}
              </FieldDescription>
            )}
            <FieldError id={errorId} errors={[fieldState.error]} />
          </Field>
        );
      }}
    />
  );
};

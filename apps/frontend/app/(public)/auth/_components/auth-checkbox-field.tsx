"use client";

import { ReactNode } from "react";

import {
  type Control,
  Controller,
  type ControllerProps,
  type FieldValues,
  type Path,
} from "react-hook-form";

import { Checkbox, Field, FieldError, FieldLabel } from "@/components/ui";

type AuthCheckboxFieldProps<T extends FieldValues> = {
  control: Control<T>;
  name: Path<T>;
  rules?: ControllerProps<T>["rules"];
  label: ReactNode;
};

export const AuthCheckboxField = <T extends FieldValues>({
  control,
  name,
  rules,
  label,
}: AuthCheckboxFieldProps<T>) => {
  return (
    <Controller
      name={name}
      control={control}
      rules={rules}
      render={({ field, fieldState }) => {
        const errorId = `${name}-error`;

        return (
          <div className="flex flex-col gap-1.5">
            <Field orientation="horizontal" className="w-auto gap-2">
              <Checkbox
                id={name}
                name={field.name}
                checked={field.value}
                onCheckedChange={field.onChange}
                inputRef={field.ref}
                aria-invalid={fieldState.invalid}
                aria-describedby={fieldState.error ? errorId : undefined}
                className="data-checked:border-brand data-checked:bg-brand dark:data-checked:bg-brand data-checked:text-zinc-950"
              />
              <FieldLabel htmlFor={name} className="font-normal text-zinc-300">
                {label}
              </FieldLabel>
            </Field>
            <FieldError id={errorId} errors={[fieldState.error]} />
          </div>
        );
      }}
    />
  );
};

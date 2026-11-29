import type { InputStatus } from "@astryxdesign/core";
import { DateInput as DateInputPrimitive } from "@astryxdesign/core/DateInput";
import type { Ref } from "react";
import type {
  Control,
  ControllerProps,
  FieldPath,
  FieldValues,
} from "react-hook-form";
import { Controller } from "react-hook-form";

export type DateInputProps = {
  label: string;
  autoFocus?: boolean;
  disabled?: boolean;
  readOnly?: boolean;
  error?: string;
};

type DateString =
  `${number}${number}${number}${number}-${number}${number}-${number}${number}`;

function DateInput(
  props: DateInputProps & {
    name: string;
    value: DateString | undefined;
    onChange: (value: DateString | undefined) => void;
    onBlur: () => void;
    ref?: Ref<HTMLInputElement | HTMLTextAreaElement | null>;
  },
) {
  const inputId = `text-input-${props.name}`;
  const status: InputStatus | undefined = props.error
    ? { type: "error", message: props.error }
    : undefined;

  return (
    <div className="flex w-full flex-col gap-1.5 mb-4">
      <div className="relative">
        <DateInputPrimitive
          id={inputId}
          label={props.label}
          value={props.value}
          onChange={props.onChange}
          onBlur={props.onBlur}
          isDisabled={props.disabled}
          status={status}
        />
      </div>
    </div>
  );
}

function FormDateInput<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
>(
  props: Pick<ControllerProps<TFieldValues, TName>, "name" | "defaultValue"> & {
    control: Control<TFieldValues>;
  } & DateInputProps,
) {
  return (
    <Controller
      name={props.name}
      control={props.control}
      defaultValue={props.defaultValue}
      render={({ field, fieldState }) => (
        <DateInput
          {...field}
          label={props.label}
          autoFocus={props.autoFocus}
          error={fieldState.error?.message}
          disabled={props.disabled}
          readOnly={props.readOnly}
        />
      )}
    />
  );
}

export default FormDateInput;

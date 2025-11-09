import {
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";

interface FormFieldProps {
  label?: string;
  fieldState: any;
  children: React.ReactNode;
  labelId?: string;
};

export default function FormField({ label, fieldState, children, labelId = "form-rhf-demo-title" }: FormFieldProps) {
  return <Field data-invalid={fieldState.invalid}>
    {
      label?.length && <FieldLabel htmlFor={labelId}>
        {label}
      </FieldLabel>
    }
    <div>
      {children}
    </div>
    {fieldState.invalid && (
      <FieldError errors={[fieldState.error]} />
    )}
  </Field>
};
import { forwardRef, type TextareaHTMLAttributes } from "react";

interface Props extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string;
  error?: string;
}

export const Textarea = forwardRef<HTMLTextAreaElement, Props>(function Textarea(
  { label, error, ...rest }, ref
) {
  return (
    <div className="fld">
      <label>{label}</label>
      <textarea ref={ref} {...rest} />
      {error && <span className="err-msg">{error}</span>}
    </div>
  );
});

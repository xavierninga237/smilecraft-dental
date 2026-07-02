import { forwardRef, type InputHTMLAttributes } from "react";

interface Props extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
}

export const Input = forwardRef<HTMLInputElement, Props>(function Input(
  { label, error, ...rest }, ref
) {
  return (
    <div className="fld">
      <label>{label}</label>
      <input ref={ref} {...rest} />
      {error && <span className="err-msg">{error}</span>}
    </div>
  );
});

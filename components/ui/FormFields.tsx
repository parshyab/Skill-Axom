import { ChevronDown } from "lucide-react";
import type { ComponentProps, ReactNode } from "react";

const fieldClass = "form-field";

export function FormLabel({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return <span className={`form-label ${className}`}>{children}</span>;
}

export function FormFieldWrap({ children }: { children: ReactNode }) {
  return <div className="form-field-wrap">{children}</div>;
}

export function FormInput(props: ComponentProps<"input">) {
  const { className = "", ...rest } = props;
  return <input className={`${fieldClass} ${className}`.trim()} {...rest} />;
}

export function FormSelect({ children, className = "", ...props }: ComponentProps<"select">) {
  return (
    <div className="form-select-wrap">
      <select className={`form-field form-select ${className}`.trim()} {...props}>
        {children}
      </select>
      <ChevronDown className="form-select-chevron" aria-hidden />
    </div>
  );
}
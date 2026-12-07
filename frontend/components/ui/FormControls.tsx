import type {
  ButtonHTMLAttributes,
  ComponentPropsWithoutRef,
  ReactNode,
} from "react";

type ButtonVariant = "primary" | "secondary" | "ghost" | "unstyled";

const buttonVariants: Record<ButtonVariant, string> = {
  primary:
    "inline-flex items-center gap-2 rounded-full bg-[#a8b5ff] font-bold text-[#17191c] transition hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a8b5ff] disabled:cursor-wait disabled:opacity-70",
  secondary:
    "inline-flex items-center justify-center gap-2 rounded-full border border-white/20 px-3 py-2 text-xs font-bold text-white/80 transition hover:border-[#a8b5ff] hover:bg-[#a8b5ff]/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a8b5ff] disabled:cursor-not-allowed disabled:opacity-45",
  ghost:
    "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#536dfe]",
  unstyled:
    "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#536dfe]",
};

function joinClasses(...classes: Array<string | undefined>) {
  return classes.filter(Boolean).join(" ");
}

export function Input({ className, ...props }: ComponentPropsWithoutRef<"input">) {
  return <input className={joinClasses("field", className)} {...props} />;
}

export function Textarea({ className, ...props }: ComponentPropsWithoutRef<"textarea">) {
  return <textarea className={joinClasses("field", className)} {...props} />;
}

export function Select({ className, ...props }: ComponentPropsWithoutRef<"select">) {
  return <select className={joinClasses("field", className)} {...props} />; 
}

export function Button({
  className,
  type = "button",
  variant = "unstyled",
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: ButtonVariant }) {
  return (
    <button
      className={joinClasses(buttonVariants[variant], className)}
      type={type}
      {...props}
    />
  );
}

export function FormField({
  children,
  className,
  label,
  required = false,
}: {
  children: ReactNode;
  className?: string;
  label: string;
  required?: boolean;
}) {
  return (
    <label className={joinClasses("grid gap-2 text-sm font-semibold text-white/80", className)}>
      <span>
        {label} {required && <span className="text-[#a8b5ff]">*</span>}
      </span>
      {children}
    </label>
  );
}

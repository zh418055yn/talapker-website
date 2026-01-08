import { ReactNode } from "react";

type ButtonVariant = "primary" | "secondary" | "outline";

interface ButtonProps {
    children: ReactNode;
    variant?: ButtonVariant;
    onClick?: () => void;
    type?: "button" | "submit";
    disabled?: boolean;
    className?: string;
}

export default function Button({
    children,
    variant = "primary",
    onClick,
    type = "button",
    disabled = false,
    className = "",      
}: ButtonProps) {
    const baseStyles = 
        "inline-flex items-center justify-center rounded-lg px-4 py-2 text-sm font-medium transition-colors focus: outline-none focus:ring-2 focus:ring-offset-2";
    
    const variants: Record<ButtonVariant, string> = {
        primary:
            "bg-[var(--primary)] text-white hover:opacity-90 focus:ring-[var(--primary)]",
        secondary:
            "bg-[var(--section)] text-white hover:opacity-90 focus:ring-[var(--section)]",
        outline:
            "border border-[var(--primary)] text-[var(--primary)] hover:bg-[var(--primary)] hover:text-white focus:ring-[var(--primary)]",
    };

    const disabledStyles = "opacity-50 cursor-not-allower";

    return(
        <button
            type = {type}
            onClick = {onClick}
            disabled = {disabled}
            className ={[
                baseStyles,
                variants[variant],
                disabled ? disabledStyles : "",
                className,
            ].join(" ")}
        >
            {children}
        </button>
    );
}
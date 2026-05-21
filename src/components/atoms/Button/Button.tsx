/**
 * Variantes visuales del botón.
 * @example <Button variant="primary">Guardar</Button>
 */
type ButtonVariant = "primary" | "secondary" | "ghost" | "accent" | "outline-light" | "white";

/**
 * Tamaños disponibles del botón.
 */
type ButtonSize = "sm" | "md" | "lg";

/**
 * Props del componente Button.
 */
export interface ButtonProps {
  /** Contenido del botón */
  children: React.ReactNode;
  /** Variante visual del botón */
  variant?: ButtonVariant;
  /** Tamaño del botón */
  size?: ButtonSize;
  /** Si el botón está deshabilitado */
  disabled?: boolean;
  /** Callback al hacer click */
  onClick?: () => void;
  /** Tipo HTML del botón */
  type?: "button" | "submit" | "reset";
  /** Etiqueta accesible (aria-label) cuando no hay texto visible */
  ariaLabel?: string;
}

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "bg-primary-600 text-white hover:bg-primary-700 focus:ring-primary-500",
  secondary:
    "bg-secondary-50 text-secondary-600 hover:bg-secondary-500 hover:text-white focus:ring-secondary-500 border border-secondary-500",
  ghost:
    "bg-transparent text-secondary-600 hover:bg-secondary-50 focus:ring-secondary-500",
  accent:
    "bg-accent text-accent-darker hover:bg-accent-light focus:ring-accent-dark",
  "outline-light":
    "bg-transparent text-white border border-[rgba(197,201,172,0.3)] hover:bg-white/10 focus:ring-white/50",
  white:
    "bg-white text-dark hover:bg-gray-100 focus:ring-gray-300",
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: "px-3 py-1.5 text-sm",
  md: "px-4 py-2 text-base",
  lg: "px-6 py-3 text-lg",
};

/**
 * Componente Button atómico.
 * Soporta variantes visuales, tamaños y atributos de accesibilidad.
 *
 * @example
 * <Button variant="primary" size="md" onClick={() => console.log('click')}>
 *   Guardar
 * </Button>
 */
export function Button({
  children,
  variant = "primary",
  size = "md",
  disabled = false,
  onClick,
  type = "button",
  ariaLabel,
}: ButtonProps) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel}
      aria-disabled={disabled}
      className={`
        inline-flex items-center justify-center rounded-md font-medium
        transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2
        ${variantClasses[variant]}
        ${sizeClasses[size]}
        ${disabled ? "opacity-50 cursor-not-allowed" : "cursor-pointer"}
      `}
    >
      {children}
    </button>
  );
}

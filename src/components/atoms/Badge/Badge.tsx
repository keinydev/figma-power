/**
 * Variantes visuales del badge.
 */
type BadgeVariant = "accent" | "neutral" | "dark";

/**
 * Props del componente Badge.
 */
export interface BadgeProps {
  /** Texto del badge */
  children: React.ReactNode;
  /** Variante visual */
  variant?: BadgeVariant;
  /** Clase CSS adicional */
  className?: string;
}

const variantClasses: Record<BadgeVariant, string> = {
  accent:
    "bg-accent-muted border-[rgba(202,243,0,0.3)] text-accent",
  neutral:
    "bg-secondary-50 border-secondary-500/30 text-secondary-600",
  dark:
    "bg-dark/20 border-dark/30 text-dark",
};

/**
 * Componente Badge atómico.
 * Muestra una etiqueta tipo pill con texto en mayúsculas.
 *
 * @example
 * <Badge variant="accent">GROWTH COMMUNITY</Badge>
 */
export function Badge({
  children,
  variant = "accent",
  className = "",
}: BadgeProps) {
  return (
    <span
      className={`
        inline-flex items-center px-4 py-2 rounded-full border
        font-sans font-semibold text-sm uppercase tracking-[1.4px]
        ${variantClasses[variant]}
        ${className}
      `}
    >
      {children}
    </span>
  );
}

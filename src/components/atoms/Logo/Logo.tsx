/**
 * Variantes de color del logo.
 */
type LogoColor = "accent" | "accent-dark" | "white";

/**
 * Tamaños del logo.
 */
type LogoSize = "sm" | "md" | "lg";

/**
 * Props del componente Logo.
 */
export interface LogoProps {
  /** Color del logo */
  color?: LogoColor;
  /** Tamaño del logo */
  size?: LogoSize;
  /** Clase CSS adicional */
  className?: string;
}

const colorClasses: Record<LogoColor, string> = {
  accent: "text-accent",
  "accent-dark": "text-accent-dark",
  white: "text-white",
};

const sizeClasses: Record<LogoSize, string> = {
  sm: "text-xl",
  md: "text-2xl",
  lg: "text-3xl",
};

/**
 * Componente Logo atómico.
 * Muestra el logotipo "Wompi" como texto estilizado.
 *
 * @example
 * <Logo color="accent-dark" size="md" />
 */
export function Logo({
  color = "accent-dark",
  size = "md",
  className = "",
}: LogoProps) {
  return (
    <span
      className={`
        font-display font-extrabold tracking-[-0.6px]
        ${colorClasses[color]}
        ${sizeClasses[size]}
        ${className}
      `}
      aria-label="Wompi"
    >
      Wompi
    </span>
  );
}

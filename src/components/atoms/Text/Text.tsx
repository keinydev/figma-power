/**
 * Tamaños de texto disponibles.
 */
type TextSize = "xs" | "sm" | "base" | "lg";

/**
 * Variantes de color del texto.
 */
type TextColor = "dark" | "muted" | "light" | "subtle" | "olive" | "accent-dark";

/**
 * Props del componente Text.
 */
export interface TextProps {
  /** Contenido del texto */
  children: React.ReactNode;
  /** Tamaño del texto */
  size?: TextSize;
  /** Color del texto */
  color?: TextColor;
  /** Si el texto debe centrarse */
  center?: boolean;
  /** Clase CSS adicional */
  className?: string;
}

const sizeClasses: Record<TextSize, string> = {
  xs: "text-xs leading-[18px]",
  sm: "text-sm leading-5",
  base: "text-base leading-6",
  lg: "text-lg leading-[29.25px]",
};

const colorClasses: Record<TextColor, string> = {
  dark: "text-dark",
  muted: "text-dark-muted",
  light: "text-dark-text",
  subtle: "text-dark-subtle",
  olive: "text-olive",
  "accent-dark": "text-olive-dark",
};

/**
 * Componente Text atómico.
 * Renderiza párrafos con variantes de tamaño y color.
 *
 * @example
 * <Text size="lg" color="light">
 *   Únete a la nueva generación de emprendedores digitales.
 * </Text>
 */
export function Text({
  children,
  size = "base",
  color = "olive",
  center = false,
  className = "",
}: TextProps) {
  return (
    <p
      className={`
        font-sans font-normal
        ${sizeClasses[size]}
        ${colorClasses[color]}
        ${center ? "text-center" : ""}
        ${className}
      `}
    >
      {children}
    </p>
  );
}

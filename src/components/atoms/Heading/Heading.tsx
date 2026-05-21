/**
 * Niveles de heading disponibles.
 */
type HeadingLevel = "h1" | "h2" | "h3" | "h4" | "h5";

/**
 * Variantes de color del heading.
 */
type HeadingColor = "dark" | "white" | "accent";

/**
 * Props del componente Heading.
 */
export interface HeadingProps {
  /** Contenido del heading */
  children: React.ReactNode;
  /** Nivel semántico del heading */
  level?: HeadingLevel;
  /** Color del texto */
  color?: HeadingColor;
  /** Clase CSS adicional */
  className?: string;
}

const levelClasses: Record<HeadingLevel, string> = {
  h1: "text-5xl leading-[1.1] tracking-[-0.96px] font-bold",
  h2: "text-[32px] leading-[1.2] tracking-[-0.32px] font-bold",
  h3: "text-2xl leading-[1.3] font-semibold",
  h4: "text-base leading-6 font-normal",
  h5: "text-base leading-6 font-bold",
};

const colorClasses: Record<HeadingColor, string> = {
  dark: "text-dark",
  white: "text-white",
  accent: "text-accent",
};

/**
 * Componente Heading atómico.
 * Renderiza headings semánticos con tipografía display (Plus Jakarta Sans).
 *
 * @example
 * <Heading level="h1" color="white">Emprende a tu ritmo</Heading>
 */
export function Heading({
  children,
  level = "h2",
  color = "dark",
  className = "",
}: HeadingProps) {
  const Tag = level;

  return (
    <Tag
      className={`
        font-display
        ${levelClasses[level]}
        ${colorClasses[color]}
        ${className}
      `}
    >
      {children}
    </Tag>
  );
}

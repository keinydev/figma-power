import { Heading, Text, Icon } from "@/components/atoms";

/**
 * Variantes de tamaño de la feature card.
 */
type FeatureCardSize = "large" | "medium" | "small";

/**
 * Variantes de tema de la feature card.
 */
type FeatureCardTheme = "light" | "dark" | "accent";

/**
 * Props del componente FeatureCard.
 */
export interface FeatureCardProps {
  /** Título de la feature */
  title: string;
  /** Descripción de la feature */
  description: string;
  /** URL del icono */
  iconSrc?: string;
  /** Texto del link de acción */
  actionLabel?: string;
  /** URL del icono de flecha para la acción */
  actionIconSrc?: string;
  /** Tamaño de la card */
  size?: FeatureCardSize;
  /** Tema visual */
  theme?: FeatureCardTheme;
  /** Contenido adicional (ej: elementos visuales) */
  children?: React.ReactNode;
  /** Clase CSS adicional */
  className?: string;
}

/**
 * Componente FeatureCard molecular.
 * Combina icono, heading y texto para mostrar una feature del producto.
 *
 * @example
 * <FeatureCard
 *   title="Analítica en tiempo real"
 *   description="Visualiza el crecimiento de tu comunidad."
 *   iconSrc="/assets/icon-chart.svg"
 *   size="large"
 *   theme="light"
 *   actionLabel="Explorar panel"
 * />
 */
export function FeatureCard({
  title,
  description,
  iconSrc,
  actionLabel,
  actionIconSrc,
  size = "medium",
  theme = "light",
  children,
  className = "",
}: FeatureCardProps) {
  const themeClasses = {
    light:
      "backdrop-blur-sm bg-white/60 border border-white/10",
    dark: "bg-dark",
    accent: "bg-gradient-to-br from-accent to-accent-light",
  };

  const sizeClasses = {
    large: "col-span-8 p-10",
    medium: "col-span-4 p-10",
    small: "col-span-4 px-10 py-[93px]",
  };

  const titleColor = theme === "dark" ? "white" : theme === "accent" ? "dark" : "dark";
  const textColor = theme === "dark" ? "subtle" : theme === "accent" ? "accent-dark" : "olive";

  return (
    <article
      className={`
        rounded-4xl overflow-hidden relative flex flex-col
        ${themeClasses[theme]}
        ${sizeClasses[size]}
        ${theme === "small" || size === "small" ? "items-center justify-center text-center" : "items-start justify-between"}
        ${className}
      `}
    >
      {/* Gradient overlay for large light cards */}
      {size === "large" && theme === "light" && (
        <div className="absolute inset-0 left-1/2 bg-gradient-to-bl from-accent-muted to-transparent pointer-events-none" />
      )}

      <div className="relative z-10 w-full">
        {iconSrc && theme !== "accent" && (
          <div
            className={`
              w-12 h-12 rounded-xl flex items-center justify-center mb-4
              ${theme === "dark" ? "bg-accent-dark rounded-full w-16 h-16" : "bg-accent-light"}
            `}
          >
            <Icon src={iconSrc} size="md" />
          </div>
        )}

        <div className={`${size === "small" ? "text-center" : ""}`}>
          <Heading level="h3" color={titleColor as "dark" | "white" | "accent"}>
            {title}
          </Heading>
          <Text
            size="base"
            color={textColor as "dark" | "muted" | "light" | "subtle" | "olive" | "accent-dark"}
            className={`mt-2 ${size === "small" ? "text-center" : ""}`}
          >
            {description}
          </Text>
        </div>
      </div>

      {actionLabel && (
        <div className="relative z-10 mt-10">
          <span className="inline-flex items-center gap-2 font-sans font-bold text-base text-accent-dark cursor-pointer hover:underline">
            {actionLabel}
            {actionIconSrc && <Icon src={actionIconSrc} size="sm" />}
          </span>
        </div>
      )}

      {children && <div className="relative z-10">{children}</div>}
    </article>
  );
}

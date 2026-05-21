/**
 * Tamaños del contenedor de icono.
 */
type IconSize = "sm" | "md" | "lg";

/**
 * Props del componente Icon.
 */
export interface IconProps {
  /** URL de la imagen del icono */
  src: string;
  /** Texto alternativo para accesibilidad */
  alt?: string;
  /** Tamaño del icono */
  size?: IconSize;
  /** Clase CSS adicional */
  className?: string;
}

const sizeClasses: Record<IconSize, string> = {
  sm: "w-4 h-4",
  md: "w-5 h-5",
  lg: "w-6 h-6",
};

/**
 * Componente Icon atómico.
 * Wrapper para iconos SVG/imagen con tamaños estandarizados.
 *
 * @example
 * <Icon src="/assets/icon-check.svg" alt="Verificado" size="md" />
 */
export function Icon({
  src,
  alt = "",
  size = "md",
  className = "",
}: IconProps) {
  return (
    <span
      className={`inline-flex items-center justify-center shrink-0 ${sizeClasses[size]} ${className}`}
      aria-hidden={!alt}
    >
      <img
        src={src}
        alt={alt}
        className="w-full h-full object-contain"
      />
    </span>
  );
}

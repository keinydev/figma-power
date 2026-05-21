/**
 * Tamaños del avatar.
 */
type AvatarSize = "sm" | "md" | "lg";

/**
 * Props del componente Avatar.
 */
export interface AvatarProps {
  /** URL de la imagen (opcional, muestra color sólido si no se provee) */
  src?: string;
  /** Texto alternativo */
  alt?: string;
  /** Tamaño del avatar */
  size?: AvatarSize;
  /** Color de fondo cuando no hay imagen */
  color?: string;
  /** Si muestra borde blanco (para stacking) */
  bordered?: boolean;
  /** Clase CSS adicional */
  className?: string;
}

const sizeClasses: Record<AvatarSize, string> = {
  sm: "w-8 h-8",
  md: "w-10 h-10",
  lg: "w-12 h-12",
};

/**
 * Componente Avatar atómico.
 * Muestra un avatar circular con imagen o color sólido.
 * Soporta stacking con borde blanco y margen negativo.
 *
 * @example
 * <Avatar color="#caf300" bordered size="md" />
 */
export function Avatar({
  src,
  alt = "",
  size = "md",
  color,
  bordered = false,
  className = "",
}: AvatarProps) {
  return (
    <span
      className={`
        inline-flex items-center justify-center rounded-full shrink-0
        ${sizeClasses[size]}
        ${bordered ? "border-2 border-white" : ""}
        ${className}
      `}
      style={color ? { backgroundColor: color } : undefined}
      role={src ? "img" : "presentation"}
      aria-label={alt || undefined}
    >
      {src && (
        <img
          src={src}
          alt={alt}
          className="w-full h-full rounded-full object-cover"
        />
      )}
    </span>
  );
}

import { Button } from "@/components/atoms";

/**
 * Props del componente Card.
 */
export interface CardProps {
  /** Título de la card */
  title: string;
  /** Descripción o contenido textual */
  description?: string;
  /** Contenido adicional en el cuerpo de la card */
  children?: React.ReactNode;
  /** Texto del botón de acción (si se proporciona, se muestra un Button) */
  actionLabel?: string;
  /** Callback de la acción */
  onAction?: () => void;
}

/**
 * Componente Card molecular.
 * Combina contenido textual con un Button atómico para demostrar composición jerárquica.
 *
 * @example
 * <Card title="Bienvenido" description="Esta es una card de ejemplo" actionLabel="Ver más" onAction={() => {}} />
 */
export function Card({
  title,
  description,
  children,
  actionLabel,
  onAction,
}: CardProps) {
  return (
    <article
      className="rounded-lg border border-secondary-50 bg-white p-6 shadow-sm transition-shadow duration-200 hover:shadow-md"
      aria-labelledby="card-title"
    >
      <h3
        id="card-title"
        className="text-lg font-semibold text-secondary-600"
      >
        {title}
      </h3>

      {description && (
        <p className="mt-2 text-sm text-secondary-500">{description}</p>
      )}

      {children && <div className="mt-4">{children}</div>}

      {actionLabel && (
        <div className="mt-4">
          <Button variant="primary" size="sm" onClick={onAction}>
            {actionLabel}
          </Button>
        </div>
      )}
    </article>
  );
}

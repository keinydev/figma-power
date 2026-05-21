import { Button } from "@/components/atoms";

/**
 * Item de navegación del header.
 */
export interface NavItem {
  /** Texto del enlace */
  label: string;
  /** URL de destino */
  href: string;
  /** Si el item está activo */
  active?: boolean;
}

/**
 * Props del componente Header.
 */
export interface HeaderProps {
  /** Título o nombre de la aplicación */
  title: string;
  /** Items de navegación */
  navItems?: NavItem[];
  /** Si muestra botón de acción principal */
  showAction?: boolean;
  /** Texto del botón de acción */
  actionLabel?: string;
  /** Callback del botón de acción */
  onAction?: () => void;
}

/**
 * Componente Header organismo.
 * Compone átomos (Button) para demostrar composición jerárquica en Atomic Design.
 * Incluye navegación con roles ARIA apropiados para accesibilidad.
 *
 * @example
 * <Header
 *   title="Mi App"
 *   navItems={[{ label: "Inicio", href: "/", active: true }]}
 *   showAction
 *   actionLabel="Contacto"
 *   onAction={() => console.log('action')}
 * />
 */
export function Header({
  title,
  navItems = [],
  showAction = false,
  actionLabel = "Acción",
  onAction,
}: HeaderProps) {
  return (
    <header className="w-full bg-white border-b border-secondary-50 px-6 py-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-8">
          <span className="text-xl font-bold text-primary-700">{title}</span>

          {navItems.length > 0 && (
            <nav aria-label="Navegación principal">
              <ul role="list" className="flex items-center gap-4">
                {navItems.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      className={`text-sm font-medium transition-colors duration-200 ${
                        item.active
                          ? "text-primary-600"
                          : "text-secondary-500 hover:text-primary-600"
                      }`}
                      aria-current={item.active ? "page" : undefined}
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          )}
        </div>

        {showAction && (
          <Button variant="primary" size="sm" onClick={onAction}>
            {actionLabel}
          </Button>
        )}
      </div>
    </header>
  );
}

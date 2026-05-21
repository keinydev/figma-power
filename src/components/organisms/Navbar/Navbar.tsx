import { Logo, Button, Icon } from "@/components/atoms";

/**
 * Item de navegación.
 */
export interface NavLinkItem {
  /** Texto del link */
  label: string;
  /** URL de destino */
  href: string;
  /** Si el link está activo */
  active?: boolean;
}

/**
 * Props del componente Navbar.
 */
export interface NavbarProps {
  /** Items de navegación */
  navItems?: NavLinkItem[];
  /** URL del icono de notificación */
  notificationIconSrc?: string;
  /** URL del avatar del usuario */
  avatarSrc?: string;
  /** Clase CSS adicional */
  className?: string;
}

/**
 * Componente Navbar organismo.
 * Barra de navegación fija con blur de fondo, logo, links y acciones de usuario.
 *
 * @example
 * <Navbar
 *   navItems={[{ label: "Dashboard", href: "/", active: true }]}
 * />
 */
export function Navbar({
  navItems = [],
  notificationIconSrc,
  avatarSrc,
  className = "",
}: NavbarProps) {
  return (
    <header
      className={`
        fixed top-0 left-0 right-0 z-50
        backdrop-blur-xl bg-[rgba(247,249,251,0.8)]
        border-b border-[rgba(197,201,172,0.1)]
        shadow-[0px_1px_2px_0px_rgba(13,28,50,0.05)]
        ${className}
      `}
    >
      <div className="max-w-[1280px] mx-auto px-4 h-16 flex items-center justify-between">
        {/* Logo */}
        <Logo color="accent-dark" size="md" />

        {/* Navigation */}
        {navItems.length > 0 && (
          <nav aria-label="Navegación principal">
            <ul className="flex items-center gap-8" role="list">
              {navItems.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className={`
                      font-sans text-sm font-semibold tracking-[0.7px] transition-colors duration-200
                      ${item.active ? "text-accent-dark font-bold" : "text-olive hover:text-accent-dark"}
                    `}
                    aria-current={item.active ? "page" : undefined}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        )}

        {/* Actions */}
        <div className="flex items-center gap-4">
          {notificationIconSrc && (
            <Button variant="ghost" size="sm" ariaLabel="Notificaciones">
              <Icon src={notificationIconSrc} size="md" />
            </Button>
          )}
          {avatarSrc && (
            <div className="w-10 h-10 rounded-full bg-accent-light border-2 border-[rgba(83,102,0,0.1)] flex items-center justify-center overflow-hidden">
              <img src={avatarSrc} alt="Avatar del usuario" className="w-4 h-4" />
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

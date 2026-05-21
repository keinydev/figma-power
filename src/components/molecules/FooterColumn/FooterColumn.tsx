import { Heading } from "@/components/atoms";

/**
 * Item de un link del footer.
 */
export interface FooterLink {
  /** Texto del link */
  label: string;
  /** URL de destino */
  href: string;
}

/**
 * Props del componente FooterColumn.
 */
export interface FooterColumnProps {
  /** Título de la columna */
  title: string;
  /** Links de la columna */
  links: FooterLink[];
  /** Clase CSS adicional */
  className?: string;
}

/**
 * Componente FooterColumn molecular.
 * Muestra una columna del footer con título y lista de links.
 *
 * @example
 * <FooterColumn
 *   title="Producto"
 *   links={[{ label: "Características", href: "/features" }]}
 * />
 */
export function FooterColumn({
  title,
  links,
  className = "",
}: FooterColumnProps) {
  return (
    <div className={`flex flex-col gap-6 ${className}`}>
      <Heading level="h5" color="white">
        {title}
      </Heading>
      <ul className="flex flex-col gap-4" role="list">
        {links.map((link) => (
          <li key={link.href}>
            <a
              href={link.href}
              className="font-sans text-base text-dark-subtle hover:text-white transition-colors duration-200"
            >
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

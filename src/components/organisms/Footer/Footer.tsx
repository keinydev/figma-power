import { Logo, Text, Icon } from "@/components/atoms";
import { FooterColumn } from "@/components/molecules";
import type { FooterLink } from "@/components/molecules";

/**
 * Icono de red social.
 */
export interface SocialIcon {
  /** URL del icono */
  src: string;
  /** Nombre de la red social */
  label: string;
  /** URL de destino */
  href: string;
}

/**
 * Columna del footer.
 */
export interface FooterColumnData {
  /** Título de la columna */
  title: string;
  /** Links de la columna */
  links: FooterLink[];
}

/**
 * Props del componente Footer.
 */
export interface FooterProps {
  /** Descripción de la marca */
  brandDescription?: string;
  /** Columnas del footer */
  columns?: FooterColumnData[];
  /** Iconos de redes sociales */
  socialIcons?: SocialIcon[];
  /** Texto de copyright */
  copyright?: string;
  /** Clase CSS adicional */
  className?: string;
}

/**
 * Componente Footer organismo.
 * Footer completo con logo, descripción, columnas de links, redes sociales y copyright.
 *
 * @example
 * <Footer
 *   brandDescription="Empoderando a la nueva generación de fundadores."
 *   columns={[{ title: "Producto", links: [{ label: "Características", href: "#" }] }]}
 *   copyright="© 2024 Wompi. All rights reserved."
 * />
 */
export function Footer({
  brandDescription = "Empoderando a la nueva generación de fundadores con tecnología financiera de punta.",
  columns = [],
  socialIcons = [],
  copyright = "© 2024 Wompi. All rights reserved.",
  className = "",
}: FooterProps) {
  return (
    <footer className={`bg-dark border-t border-[rgba(197,201,172,0.1)] py-16 px-4 ${className}`}>
      <div className="max-w-[1280px] mx-auto px-4 flex flex-col gap-16">
        {/* Main content */}
        <div className="grid grid-cols-4 gap-12">
          {/* Brand column */}
          <div className="flex flex-col gap-6">
            <Logo color="accent" size="md" />
            <Text size="sm" color="muted">
              {brandDescription}
            </Text>
          </div>

          {/* Link columns */}
          {columns.map((column) => (
            <FooterColumn
              key={column.title}
              title={column.title}
              links={column.links}
            />
          ))}
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/5 pt-8 flex items-center justify-between">
          <Text size="sm" color="muted" className="opacity-60">
            {copyright}
          </Text>

          {socialIcons.length > 0 && (
            <div className="flex items-center gap-6">
              {socialIcons.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="opacity-60 hover:opacity-100 transition-opacity"
                >
                  <Icon src={social.src} size="md" alt={social.label} />
                </a>
              ))}
            </div>
          )}
        </div>
      </div>
    </footer>
  );
}

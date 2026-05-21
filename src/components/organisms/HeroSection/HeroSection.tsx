import { Badge, Heading, Text, Button } from "@/components/atoms";

/**
 * Props del componente HeroSection.
 */
export interface HeroSectionProps {
  /** Texto del badge */
  badgeText?: string;
  /** Título principal */
  title: string;
  /** Texto con acento de color */
  titleAccent?: string;
  /** Descripción del hero */
  description: string;
  /** Texto del botón primario */
  primaryAction?: string;
  /** Texto del botón secundario */
  secondaryAction?: string;
  /** Callback del botón primario */
  onPrimaryAction?: () => void;
  /** Callback del botón secundario */
  onSecondaryAction?: () => void;
  /** Logos de confianza */
  trustLogos?: string[];
  /** URL de la imagen de fondo */
  backgroundImageSrc?: string;
  /** Clase CSS adicional */
  className?: string;
}

/**
 * Componente HeroSection organismo.
 * Sección hero con fondo oscuro, badge, título con acento, descripción, CTAs y logos de confianza.
 *
 * @example
 * <HeroSection
 *   badgeText="GROWTH COMMUNITY"
 *   title="Emprende a tu "
 *   titleAccent="ritmo"
 *   description="Únete a la nueva generación de emprendedores digitales."
 *   primaryAction="Start for free"
 *   secondaryAction="Ver comunidad"
 *   trustLogos={["TECHFLOW", "LUMINA", "NEXUS", "VANTAGE"]}
 * />
 */
export function HeroSection({
  badgeText = "GROWTH COMMUNITY",
  title,
  titleAccent,
  description,
  primaryAction,
  secondaryAction,
  onPrimaryAction,
  onSecondaryAction,
  trustLogos = [],
  backgroundImageSrc,
  className = "",
}: HeroSectionProps) {
  return (
    <section
      className={`
        relative bg-dark min-h-[795px] flex items-center justify-center overflow-hidden
        ${className}
      `}
    >
      {/* Background image with gradient overlay */}
      {backgroundImageSrc && (
        <div className="absolute inset-0 opacity-40">
          <img
            src={backgroundImageSrc}
            alt=""
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-dark via-dark/80 to-transparent" />
        </div>
      )}

      {/* Content */}
      <div className="relative z-10 max-w-[1280px] w-full px-4">
        <div className="max-w-[672px] flex flex-col gap-6">
          {/* Badge */}
          {badgeText && <Badge variant="accent">{badgeText}</Badge>}

          {/* Title */}
          <Heading level="h1" color="white">
            {title}
            {titleAccent && (
              <span className="text-accent">{titleAccent}</span>
            )}
          </Heading>

          {/* Description */}
          <div className="max-w-[512px]">
            <Text size="lg" color="light">
              {description}
            </Text>
          </div>

          {/* CTAs */}
          {(primaryAction || secondaryAction) && (
            <div className="flex gap-4 pt-4">
              {primaryAction && (
                <Button variant="accent" size="md" onClick={onPrimaryAction}>
                  {primaryAction}
                </Button>
              )}
              {secondaryAction && (
                <Button variant="outline-light" size="md" onClick={onSecondaryAction}>
                  {secondaryAction}
                </Button>
              )}
            </div>
          )}

          {/* Trust logos */}
          {trustLogos.length > 0 && (
            <div className="flex flex-col gap-6 pt-10">
              <Text size="xs" color="muted" className="uppercase tracking-[1.2px]">
                CONFÍAN EN NOSOTROS
              </Text>
              <div className="flex items-center gap-8 opacity-60">
                {trustLogos.map((logo) => (
                  <span
                    key={logo}
                    className="font-sans font-bold text-2xl text-white tracking-[-1.2px]"
                  >
                    {logo}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

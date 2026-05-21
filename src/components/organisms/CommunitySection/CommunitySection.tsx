import { Heading, Button } from "@/components/atoms";
import { BenefitItem } from "@/components/molecules";

/**
 * Beneficio de la comunidad.
 */
export interface CommunityBenefit {
  /** URL del icono */
  iconSrc: string;
  /** Título del beneficio */
  title: string;
  /** Descripción del beneficio */
  description: string;
}

/**
 * Props del componente CommunitySection.
 */
export interface CommunitySectionProps {
  /** Título de la sección */
  title?: string;
  /** Lista de beneficios */
  benefits?: CommunityBenefit[];
  /** Texto del botón CTA */
  ctaLabel?: string;
  /** Callback del CTA */
  onCtaClick?: () => void;
  /** URL de la imagen lateral */
  imageSrc?: string;
  /** Clase CSS adicional */
  className?: string;
}

/**
 * Componente CommunitySection organismo.
 * Sección dividida con imagen a la izquierda y contenido de comunidad a la derecha.
 *
 * @example
 * <CommunitySection
 *   title="No solo una plataforma, una comunidad."
 *   benefits={[{ iconSrc: "/icon.svg", title: "Mentorías VIP", description: "..." }]}
 *   ctaLabel="Apply for Community"
 *   imageSrc="/community.jpg"
 * />
 */
export function CommunitySection({
  title = "No solo una plataforma, una comunidad.",
  benefits = [],
  ctaLabel = "Apply for Community",
  onCtaClick,
  imageSrc,
  className = "",
}: CommunitySectionProps) {
  return (
    <section className={`flex min-h-[600px] ${className}`}>
      {/* Image half */}
      <div className="flex-1 relative min-h-[400px]">
        {imageSrc && (
          <img
            src={imageSrc}
            alt="Comunidad de emprendedores"
            className="absolute inset-0 w-full h-full object-cover"
          />
        )}
      </div>

      {/* Content half */}
      <div className="flex-1 bg-dark flex flex-col justify-center p-24">
        <div className="pb-6">
          <Heading level="h2" color="accent">
            {title}
          </Heading>
        </div>

        <div className="flex flex-col gap-8">
          {benefits.map((benefit) => (
            <BenefitItem
              key={benefit.title}
              iconSrc={benefit.iconSrc}
              title={benefit.title}
              description={benefit.description}
            />
          ))}

          {ctaLabel && (
            <div>
              <Button variant="white" size="md" onClick={onCtaClick}>
                {ctaLabel}
              </Button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

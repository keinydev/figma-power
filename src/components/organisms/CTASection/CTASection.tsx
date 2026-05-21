import { Heading, Text, Button } from "@/components/atoms";

/**
 * Props del componente CTASection.
 */
export interface CTASectionProps {
  /** Título del CTA */
  title?: string;
  /** Descripción del CTA */
  description?: string;
  /** Texto del botón */
  buttonLabel?: string;
  /** Callback del botón */
  onButtonClick?: () => void;
  /** Clase CSS adicional */
  className?: string;
}

/**
 * Componente CTASection organismo.
 * Sección de call-to-action con fondo oscuro, efectos de blur y botón prominente.
 *
 * @example
 * <CTASection
 *   title="¿Listo para dar el siguiente paso?"
 *   description="Únete hoy y obtén 3 meses de Wompi Pro gratis."
 *   buttonLabel="Crear mi cuenta gratis"
 * />
 */
export function CTASection({
  title = "¿Listo para dar el siguiente paso?",
  description = "Únete hoy y obtén 3 meses de Wompi Pro gratis para impulsar tu startup.",
  buttonLabel = "Crear mi cuenta gratis",
  onButtonClick,
  className = "",
}: CTASectionProps) {
  return (
    <section className={`bg-[#eceef0] py-20 px-4 ${className}`}>
      <div className="max-w-[1280px] mx-auto">
        <div className="bg-dark rounded-5xl px-24 py-24 flex flex-col items-center text-center relative overflow-hidden">
          {/* Blur decorations */}
          <div className="absolute -top-24 -left-24 w-64 h-64 rounded-full bg-accent-dark opacity-20 blur-[50px]" />
          <div className="absolute -bottom-24 -right-24 w-64 h-64 rounded-full bg-accent opacity-20 blur-[50px]" />

          {/* Content */}
          <div className="relative z-10 flex flex-col items-center gap-8">
            <Heading level="h1" color="white" className="text-center">
              {title}
            </Heading>

            <div className="max-w-[672px]">
              <Text size="lg" color="light" center>
                {description}
              </Text>
            </div>

            <div className="pt-4">
              <Button variant="accent" size="lg" onClick={onButtonClick}>
                {buttonLabel}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

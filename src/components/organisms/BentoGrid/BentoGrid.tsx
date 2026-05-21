import { Heading, Text, Icon, Avatar } from "@/components/atoms";

/**
 * Props del componente BentoGrid.
 */
export interface BentoGridProps {
  /** URL del icono de analítica */
  analyticsIconSrc?: string;
  /** URL del icono de flecha */
  arrowIconSrc?: string;
  /** URL del icono de comunidad */
  communityIconSrc?: string;
  /** Clase CSS adicional */
  className?: string;
}

/**
 * Componente BentoGrid organismo.
 * Grid de features estilo bento con tarjetas de diferentes tamaños y temas.
 *
 * @example
 * <BentoGrid
 *   analyticsIconSrc="/assets/icon-chart.svg"
 *   arrowIconSrc="/assets/icon-arrow.svg"
 *   communityIconSrc="/assets/icon-community.svg"
 * />
 */
export function BentoGrid({
  analyticsIconSrc,
  arrowIconSrc,
  communityIconSrc,
  className = "",
}: BentoGridProps) {
  return (
    <section className={`bg-[#f7f9fb] py-20 px-4 ${className}`}>
      <div className="max-w-[1280px] mx-auto flex flex-col gap-16">
        {/* Section header */}
        <div className="flex flex-col gap-4 items-center text-center">
          <Heading level="h2" color="dark">
            Herramientas para escalar
          </Heading>
          <div className="max-w-[576px]">
            <Text size="base" color="olive" center>
              Diseñamos un ecosistema financiero pensado específicamente para las
              necesidades de los creadores y emprendedores modernos.
            </Text>
          </div>
        </div>

        {/* Bento grid */}
        <div className="grid grid-cols-12 gap-6">
          {/* Large Feature Card - Analítica */}
          <article className="col-span-8 rounded-4xl backdrop-blur-sm bg-white/60 border border-white/10 p-10 flex flex-col justify-between relative overflow-hidden min-h-[337px]">
            <div className="absolute inset-0 left-1/2 bg-gradient-to-bl from-accent-muted to-transparent pointer-events-none" />
            <div className="relative z-10 flex flex-col gap-4">
              {analyticsIconSrc && (
                <div className="w-12 h-12 rounded-xl bg-accent-light flex items-center justify-center">
                  <Icon src={analyticsIconSrc} size="md" />
                </div>
              )}
              <Heading level="h3" color="dark" className="pt-2">
                Analítica en tiempo real
              </Heading>
              <div className="max-w-[384px]">
                <Text size="base" color="olive">
                  Visualiza el crecimiento de tu comunidad y tus ingresos con
                  dashboards inteligentes que aprenden de tu negocio.
                </Text>
              </div>
            </div>
            <div className="relative z-10 pt-10">
              <span className="inline-flex items-center gap-2 font-sans font-bold text-base text-accent-dark cursor-pointer hover:underline">
                Explorar panel
                {arrowIconSrc && <Icon src={arrowIconSrc} size="sm" />}
              </span>
            </div>
          </article>

          {/* Small Feature Card - Comunidad */}
          <article className="col-span-4 rounded-4xl bg-dark px-10 py-[93px] flex flex-col items-center justify-center text-center min-h-[337px]">
            {communityIconSrc && (
              <div className="w-16 h-16 rounded-full bg-accent-dark flex items-center justify-center mb-6 shadow-[0px_10px_15px_-3px_rgba(83,102,0,0.2)]">
                <Icon src={communityIconSrc} size="lg" />
              </div>
            )}
            <Heading level="h3" color="white">
              Comunidad
            </Heading>
            <Text size="base" color="subtle" center className="mt-2">
              Conecta con +10k fundadores de LATAM.
            </Text>
          </article>

          {/* Medium Feature Card - Pagos Globales */}
          <article className="col-span-4 rounded-4xl backdrop-blur-sm bg-white/60 border border-[rgba(83,102,0,0.1)] p-10 flex flex-col justify-between min-h-[240px]">
            <Heading level="h3" color="dark">
              Pagos Globales
            </Heading>
            <div className="flex items-center pb-6">
              <Avatar color="#d6e3ff" bordered size="md" className="-mr-3" />
              <Avatar color="#caf300" bordered size="md" className="-mr-3" />
              <Avatar color="#7df4ff" bordered size="md" />
            </div>
            <Text size="sm" color="olive">
              Acepta pagos de cualquier parte del mundo con comisiones mínimas.
            </Text>
          </article>

          {/* Medium Feature Card - Tarjetas Virtuales */}
          <article className="col-span-8 rounded-4xl bg-gradient-to-br from-accent to-accent-light p-10 flex items-center justify-between relative overflow-hidden min-h-[240px]">
            <div className="max-w-[448px]">
              <Heading level="h3" color="dark">
                Tarjetas Virtuales Instantáneas
              </Heading>
              <Text size="base" color="accent-dark" className="mt-4">
                Crea tarjetas para tu equipo o suscripciones en segundos.
                Control total de gastos desde una app.
              </Text>
            </div>
            {/* Virtual card visual */}
            <div className="absolute right-10 rotate-12">
              <div className="w-64 h-40 rounded-2xl bg-dark/10 border border-white/20" />
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

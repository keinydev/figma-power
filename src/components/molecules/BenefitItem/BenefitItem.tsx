import { Icon, Heading, Text } from "@/components/atoms";

/**
 * Props del componente BenefitItem.
 */
export interface BenefitItemProps {
  /** URL del icono */
  iconSrc: string;
  /** Título del beneficio */
  title: string;
  /** Descripción del beneficio */
  description: string;
  /** Clase CSS adicional */
  className?: string;
}

/**
 * Componente BenefitItem molecular.
 * Muestra un beneficio con icono, título y descripción en layout horizontal.
 *
 * @example
 * <BenefitItem
 *   iconSrc="/assets/icon-mentor.svg"
 *   title="Mentorías VIP"
 *   description="Sesiones semanales con emprendedores que ya han escalado."
 * />
 */
export function BenefitItem({
  iconSrc,
  title,
  description,
  className = "",
}: BenefitItemProps) {
  return (
    <div className={`flex gap-6 items-start ${className}`}>
      <div className="shrink-0 pt-1">
        <Icon src={iconSrc} size="lg" />
      </div>
      <div className="flex flex-col gap-2">
        <Heading level="h4" color="white">
          {title}
        </Heading>
        <Text size="base" color="light">
          {description}
        </Text>
      </div>
    </div>
  );
}

"use client";

import {
  Navbar,
  HeroSection,
  BentoGrid,
  CommunitySection,
  CTASection,
  Footer,
} from "@/components/organisms";

const navItems = [
  { label: "Dashboard", href: "/dashboard", active: true },
  { label: "Activity", href: "/activity" },
  { label: "Cards", href: "/cards" },
  { label: "Settings", href: "/settings" },
];

const communityBenefits = [
  {
    iconSrc: "https://www.figma.com/api/mcp/asset/498f1bda-45e1-422d-a364-2bd5adefc393",
    title: "Mentorías VIP",
    description:
      "Sesiones semanales con emprendedores que ya han escalado sus startups a Serie A.",
  },
  {
    iconSrc: "https://www.figma.com/api/mcp/asset/2df78c3c-d531-4349-a5c6-6a174802ff2a",
    title: "Desafíos Mensuales",
    description:
      "Participa en retos de crecimiento y gana fondos para tu próximo gran hito.",
  },
];

const footerColumns = [
  {
    title: "Producto",
    links: [
      { label: "Características", href: "#" },
      { label: "Seguridad", href: "#" },
      { label: "Precios", href: "#" },
    ],
  },
  {
    title: "Comunidad",
    links: [
      { label: "Eventos", href: "#" },
      { label: "Blog", href: "#" },
      { label: "Historias de éxito", href: "#" },
    ],
  },
  {
    title: "Soporte",
    links: [
      { label: "Centro de ayuda", href: "#" },
      { label: "Documentación API", href: "#" },
      { label: "Contacto", href: "#" },
    ],
  },
];

const socialIcons = [
  {
    src: "https://www.figma.com/api/mcp/asset/f2308411-3302-4b0f-8b53-92d755905d16",
    label: "Twitter",
    href: "#",
  },
  {
    src: "https://www.figma.com/api/mcp/asset/6e44d7be-37ae-435b-b2e4-cef9470c2846",
    label: "YouTube",
    href: "#",
  },
  {
    src: "https://www.figma.com/api/mcp/asset/e1f2a911-ab89-45ae-8340-8841167baae6",
    label: "LinkedIn",
    href: "#",
  },
];

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Navbar fija con blur */}
      <Navbar
        navItems={navItems}
        notificationIconSrc="https://www.figma.com/api/mcp/asset/e4ca0a9e-06e8-4b3c-82ea-2e3c6ac5f88f"
        avatarSrc="https://www.figma.com/api/mcp/asset/7520c92b-742b-4d11-8731-ce938987a37b"
      />

      {/* Main content */}
      <main className="flex-1 pt-[65px]">
        {/* Hero Section */}
        <HeroSection
          badgeText="GROWTH COMMUNITY"
          title="Emprende a tu "
          titleAccent="ritmo"
          description="Únete a la nueva generación de emprendedores digitales que están transformando la economía. Con Wompi, el crecimiento de tu startup no tiene límites."
          primaryAction="Start for free"
          secondaryAction="Ver comunidad"
          trustLogos={["TECHFLOW", "LUMINA", "NEXUS", "VANTAGE"]}
          backgroundImageSrc="https://www.figma.com/api/mcp/asset/e56b75d0-885f-4875-a85a-08944431eeff"
        />

        {/* Bento Grid - Features */}
        <BentoGrid
          analyticsIconSrc="https://www.figma.com/api/mcp/asset/ef15387f-b95c-411f-9393-5db5239bbb9e"
          arrowIconSrc="https://www.figma.com/api/mcp/asset/4dc2719d-dcbf-49c9-b7e7-695358b3d5a5"
          communityIconSrc="https://www.figma.com/api/mcp/asset/a9b23b84-8e97-45de-b1df-3cc646c98318"
        />

        {/* Community Section */}
        <CommunitySection
          title="No solo una plataforma, una comunidad."
          benefits={communityBenefits}
          ctaLabel="Apply for Community"
          imageSrc="https://www.figma.com/api/mcp/asset/ec02aeb9-6edd-4423-8737-e6e8dd0bb067"
        />

        {/* CTA Final */}
        <CTASection
          title="¿Listo para dar el siguiente paso?"
          description="Únete hoy y obtén 3 meses de Wompi Pro gratis para impulsar tu startup."
          buttonLabel="Crear mi cuenta gratis"
        />
      </main>

      {/* Footer */}
      <Footer
        brandDescription="Empoderando a la nueva generación de fundadores con tecnología financiera de punta."
        columns={footerColumns}
        socialIcons={socialIcons}
        copyright="© 2024 Wompi. All rights reserved."
      />
    </div>
  );
}

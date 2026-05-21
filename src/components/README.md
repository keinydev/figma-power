# Guía de Atomic Design

Este proyecto organiza los componentes siguiendo la metodología **Atomic Design**, creada por Brad Frost. Esta metodología divide la interfaz de usuario en cinco niveles jerárquicos que facilitan la reutilización, consistencia y escalabilidad.

## Niveles

### 1. Átomos (`atoms/`)

Los **átomos** son los componentes más básicos e indivisibles de la interfaz. No dependen de otros componentes y representan elementos HTML fundamentales con estilos y comportamiento encapsulados.

**Ejemplos:**

- Botones (`Button`)
- Inputs de texto (`TextInput`)
- Labels (`Label`)
- Iconos (`Icon`)
- Badges (`Badge`)

**Cuándo usar:** Cuando necesitas un elemento UI que no se puede descomponer en partes más pequeñas y que será reutilizado en múltiples contextos.

---

### 2. Moléculas (`molecules/`)

Las **moléculas** son combinaciones simples de átomos que forman una unidad funcional. Cada molécula tiene una responsabilidad clara y específica.

**Ejemplos:**

- Card (`Card`) — combina título, descripción y botón
- Campo de formulario (`FormField`) — combina label + input + mensaje de error
- Barra de búsqueda (`SearchBar`) — combina input + botón

**Cuándo usar:** Cuando necesitas agrupar átomos que trabajan juntos para cumplir una función específica. Si el componente usa otros componentes pero sigue siendo relativamente simple, es una molécula.

---

### 3. Organismos (`organisms/`)

Los **organismos** son secciones complejas de la interfaz compuestas por moléculas y/o átomos. Representan partes distinguibles de una página.

**Ejemplos:**

- Header (`Header`) — combina logo, navegación y botones de acción
- Footer (`Footer`) — combina links, información de contacto y redes sociales
- Sidebar (`Sidebar`) — combina navegación y filtros
- Lista de productos (`ProductList`) — combina múltiples cards

**Cuándo usar:** Cuando necesitas una sección completa de la interfaz que agrupa múltiples moléculas y átomos con una función de alto nivel (navegación, listado, formulario completo).

---

### 4. Templates (`templates/`)

Los **templates** definen la estructura y disposición (layout) de una página sin contenido específico. Establecen dónde se colocan los organismos y cómo se distribuye el espacio.

**Ejemplos:**

- Layout principal (`MainTemplate`) — define header + contenido + footer
- Layout de dashboard (`DashboardTemplate`) — define sidebar + área principal
- Layout de autenticación (`AuthTemplate`) — define formulario centrado

**Cuándo usar:** Cuando necesitas definir la estructura de una página que será reutilizada con diferentes contenidos. Los templates son "esqueletos" que organizan organismos.

---

### 5. Páginas (`pages/`)

Las **páginas** son instancias concretas de templates con contenido real y datos específicos. Representan lo que el usuario final ve en pantalla.

**Ejemplos:**

- Página de inicio (`HomePage`) — template principal con contenido de bienvenida
- Página de perfil (`ProfilePage`) — template de dashboard con datos del usuario
- Página de login (`LoginPage`) — template de auth con formulario de acceso

**Cuándo usar:** Cuando necesitas una vista completa con datos reales. Las páginas conectan templates con contenido específico.

---

## Reglas de Composición

1. **Los componentes solo importan de niveles inferiores**, nunca de niveles superiores o del mismo nivel.
2. **Cada componente tiene su propia carpeta** con un archivo principal y un `index.ts` de re-exportación.
3. **Los archivos `index.ts` de cada nivel** sirven como punto único de importación.
4. **Usa path aliases** para importar: `@/components/atoms/Button`

## Estructura de un Componente

```
src/components/{nivel}/{NombreComponente}/
├── {NombreComponente}.tsx   # Implementación del componente
└── index.ts                 # Re-exportación
```

## Ejemplo de Importación

```typescript
// Importar un átomo
import { Button } from "@/components/atoms";

// Importar una molécula
import { Card } from "@/components/molecules";

// Importar un organismo
import { Header } from "@/components/organisms";
```

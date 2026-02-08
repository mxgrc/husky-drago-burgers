# 🍔 Husky Drago Burgers - Sistema de Pedidos Online

Sistema de pedidos online para Husky Drago Burgers construido con Next.js 14, TypeScript y Tailwind CSS.

## 🚀 Características

- ✅ Pantalla de bienvenida con branding del local
- ✅ Menú interactivo con botones +/- para cada hamburguesa
- ✅ Soporte para hamburguesas Simple y Doble
- ✅ Carrito de compras en tiempo real
- ✅ Modal de confirmación con resumen del pedido
- ✅ Integración directa con WhatsApp
- ✅ Diseño mobile-first y 100% responsive
- ✅ Animaciones suaves y UX profesional

## 📋 Requisitos Previos

- Node.js 18+ instalado
- npm o yarn
- Cuenta en Vercel (para deployment)

## 🔧 Instalación Local

1. **Clonar o descargar el proyecto**

2. **Instalar dependencias**
   ```bash
   npm install
   ```

3. **Configurar número de WhatsApp**
   
   Editar el archivo `app/page.tsx` y buscar la línea:
   ```typescript
   const phoneNumber = '56900000000'; // REEMPLAZAR CON EL NÚMERO REAL
   ```
   
   Reemplazar con el número de WhatsApp del negocio en formato internacional:
   - Ejemplo para Chile: `56912345678` (sin +, sin espacios, sin guiones)

4. **Ejecutar en desarrollo**
   ```bash
   npm run dev
   ```
   
   La aplicación estará disponible en `http://localhost:3000`

## 📱 Configuración del Número de WhatsApp

⚠️ **IMPORTANTE**: Antes de hacer el deploy, debes configurar el número de WhatsApp.

En el archivo `app/page.tsx`, línea 177, reemplaza:
```typescript
const phoneNumber = '56900000000';
```

Con tu número real en formato internacional (sin +, espacios ni guiones):
- ✅ Correcto: `56912345678`
- ❌ Incorrecto: `+56 9 1234 5678`
- ❌ Incorrecto: `+56-9-1234-5678`

## 🚀 Deploy en Vercel

### Opción 1: Deploy desde GitHub (Recomendado)

1. **Subir el proyecto a GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/TU-USUARIO/husky-drago-burgers.git
   git push -u origin main
   ```

2. **Conectar con Vercel**
   - Ve a [vercel.com](https://vercel.com)
   - Click en "Add New Project"
   - Importa tu repositorio de GitHub
   - Vercel detectará automáticamente Next.js
   - Click en "Deploy"

3. **¡Listo!** Tu app estará en línea en minutos

### Opción 2: Deploy directo desde CLI

1. **Instalar Vercel CLI**
   ```bash
   npm install -g vercel
   ```

2. **Login en Vercel**
   ```bash
   vercel login
   ```

3. **Deploy**
   ```bash
   vercel
   ```
   
   Seguir las instrucciones en pantalla. En la primera vez te preguntará:
   - Link to existing project? → No
   - Project name → husky-drago-burgers
   - Directory → ./ (presiona Enter)
   - Override settings? → No

4. **Deploy a producción**
   ```bash
   vercel --prod
   ```

## 📂 Estructura del Proyecto

```
husky-drago-burgers/
├── app/
│   ├── globals.css          # Estilos globales y utilidades de Tailwind
│   ├── layout.tsx           # Layout principal de Next.js
│   └── page.tsx             # Componente principal de la aplicación
├── public/                  # Archivos estáticos (puedes agregar el logo aquí)
├── .gitignore
├── next.config.js           # Configuración de Next.js
├── package.json             # Dependencias del proyecto
├── postcss.config.js        # Configuración de PostCSS
├── tailwind.config.ts       # Configuración de Tailwind CSS
└── tsconfig.json            # Configuración de TypeScript
```

## 🎨 Personalización

### Cambiar Colores

Edita `tailwind.config.ts`:
```typescript
colors: {
  'drago-dark': '#1a1a1a',      // Fondo oscuro
  'drago-gold': '#d4af37',      // Dorado principal
  'drago-orange': '#ff6b35',    // Naranja de acentos
  'drago-red': '#dc2626',       // Rojo de botones
}
```

### Modificar Horarios o Información

Edita `app/page.tsx` y busca las secciones con los textos que deseas cambiar.

### Agregar o Modificar Hamburguesas

Edita el array `menuItems` en `app/page.tsx`:
```typescript
const menuItems: BurgerItem[] = [
  {
    id: 'nueva-burger',
    name: '🔥 NUEVA BURGER',
    description: ['Ingrediente 1', 'Ingrediente 2'],
    priceSimple: 8900,
    priceDouble: 9900,  // Opcional
    hasDouble: true     // true si tiene opción doble
  },
  // ...
];
```

## 🔍 Testing

Antes de hacer público el sistema:

1. ✅ Verifica que el número de WhatsApp esté correcto
2. ✅ Prueba hacer un pedido completo y enviar a WhatsApp
3. ✅ Confirma que el mensaje llegue correctamente
4. ✅ Prueba en diferentes dispositivos móviles
5. ✅ Verifica los precios y descripciones

## 📱 Uso del Sistema

### Para los Clientes:

1. Entran al sitio web
2. Click en "IR A PEDIR"
3. Seleccionan hamburguesas con botones +/-
4. Eligen entre Simple o Doble (donde aplique)
5. Click en "Ver Pedido" (botón flotante)
6. Revisan su pedido y total
7. Click en "ENVIAR AL WHATSAPP"
8. Se abre WhatsApp con el pedido prellenado
9. Solo presionan enviar

### Para el Negocio:

- Recibirás los pedidos directamente en WhatsApp
- El mensaje incluye:
  - Detalle de cada hamburguesa
  - Cantidades
  - Precios individuales
  - Total a pagar
  - Recordatorio de la dirección

## 🆘 Soporte

Si encuentras algún problema:

1. Revisa que todas las dependencias estén instaladas
2. Verifica la versión de Node.js (debe ser 18+)
3. Asegúrate de que el número de WhatsApp esté en el formato correcto
4. Revisa la consola del navegador para errores

## 📄 Licencia

Este proyecto fue creado específicamente para Husky Drago Burgers.

---

**¡Listo para recibir pedidos! 🍔🔥**

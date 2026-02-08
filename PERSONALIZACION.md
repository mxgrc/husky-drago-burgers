# 🎨 GUÍA DE PERSONALIZACIÓN

Esta guía te muestra cómo personalizar diferentes aspectos de la aplicación.

---

## 📱 CAMBIAR EL NÚMERO DE WHATSAPP

**Archivo**: `app/page.tsx`  
**Línea**: ~177

```typescript
// ❌ ANTES (número de ejemplo)
const phoneNumber = '56900000000';

// ✅ DESPUÉS (tu número real)
const phoneNumber = '56912345678';
```

**Formato correcto**:
- Código de país sin +: `56` (Chile)
- Número sin espacios: `912345678`
- Resultado: `56912345678`

---

## 🍔 AGREGAR UNA NUEVA HAMBURGUESA

**Archivo**: `app/page.tsx`  
**Busca**: `const menuItems: BurgerItem[]`

```typescript
const menuItems: BurgerItem[] = [
  // ... hamburguesas existentes ...
  
  // ✨ NUEVA HAMBURGUESA
  {
    id: 'super-drago',              // ID único (sin espacios)
    name: '🌟 SUPER DRAGO',         // Nombre que verá el cliente
    description: [                   // Lista de ingredientes
      'Pan brioche',
      'Doble carne smash 200 g',
      'Queso cheddar doble',
      'Tocino ahumado',
      'Huevo frito',
      'Salsa especial'
    ],
    priceSimple: 9900,              // Precio de la versión simple
    priceDouble: 11900,             // Precio de la versión doble (opcional)
    hasDouble: true                 // true = tiene opción doble
  }
];
```

**Si no tiene versión doble**:
```typescript
{
  id: 'veggie',
  name: '🥬 VEGGIE BURGER',
  description: ['Pan integral', 'Hamburguesa vegetal', 'Aguacate'],
  priceSimple: 7500,
  hasDouble: false  // ← No tendrá opción doble
}
```

---

## 💰 CAMBIAR PRECIOS

**Archivo**: `app/page.tsx`  
**Busca**: La hamburguesa específica en `menuItems`

```typescript
{
  id: 'drago',
  name: '🔥 DRAGO BURGER',
  // ...
  priceSimple: 8500,  // ← Cambia aquí el precio simple
  priceDouble: 9500,  // ← Cambia aquí el precio doble
  hasDouble: true
}
```

---

## 📝 MODIFICAR INGREDIENTES

**Archivo**: `app/page.tsx`  
**Busca**: La descripción de la hamburguesa

```typescript
{
  id: 'husky',
  name: '🐺 HUSKY BURGER',
  description: [
    'Pan brioche',
    'Carne smash 100 g',
    'Queso cheddar fundido',
    'Aros de cebolla crujientes',  // ← Puedes editar
    'Tocino ahumado',               // ← Puedes editar
    'BBQ',                          // ← Puedes editar
    'Salsa especial'                // ← Puedes agregar nuevas líneas
  ],
  // ...
}
```

---

## 🕐 CAMBIAR HORARIOS

Hay varios lugares donde aparece el horario. Búscalos y cámbialos todos:

**Archivo**: `app/page.tsx`

### Pantalla de Bienvenida
Busca: `"Jueves a Sábado: 19:00 - 22:30"`

```typescript
<span className="text-sm">🕐 Jueves a Sábado: 19:00 - 22:30</span>
```

Cambia a:
```typescript
<span className="text-sm">🕐 Lunes a Domingo: 18:00 - 23:00</span>
```

### En el Menú
Busca: `"Jueves a Sábado de 19:00 a 22:30"`

### En el Modal del Carrito
Busca: `"Jueves a Sábado: 19:00 - 22:30"`

---

## 📍 CAMBIAR DIRECCIÓN

**Archivo**: `app/page.tsx`

Busca todos los lugares donde aparece `"Balmaceda 1669, Talagante"` y reemplázalos:

```typescript
// Ejemplo 1: Pantalla de bienvenida
<span className="text-sm">📍 Nueva Dirección 123, Comuna</span>

// Ejemplo 2: En el info del menú
<p>📍 Dirección: Nueva Dirección 123, Comuna</p>

// Ejemplo 3: En el mensaje de WhatsApp (línea ~186)
message += `📍 Retiro en: Nueva Dirección 123, Comuna`;
```

---

## 🎨 CAMBIAR COLORES

**Archivo**: `tailwind.config.ts`

```typescript
colors: {
  'drago-dark': '#1a1a1a',   // 🖤 Fondo oscuro de la app
  'drago-gold': '#d4af37',   // ✨ Color dorado (títulos, botones)
  'drago-orange': '#ff6b35', // 🔥 Naranja (acentos)
  'drago-red': '#dc2626',    // 🔴 Rojo (botón de quitar)
}
```

### Ejemplos de cambios:

**Tema más oscuro**:
```typescript
colors: {
  'drago-dark': '#0a0a0a',    // Más oscuro
  'drago-gold': '#FFD700',    // Dorado más brillante
  'drago-orange': '#FF4500',  // Naranja más intenso
  'drago-red': '#8B0000',     // Rojo más oscuro
}
```

**Tema azul**:
```typescript
colors: {
  'drago-dark': '#1a1d2e',    // Azul oscuro
  'drago-gold': '#4A90E2',    // Azul
  'drago-orange': '#64B5F6',  // Azul claro
  'drago-red': '#d32f2f',     // Rojo
}
```

---

## 📱 PERSONALIZAR MENSAJE DE WHATSAPP

**Archivo**: `app/page.tsx`  
**Línea**: ~179

```typescript
const sendToWhatsApp = () => {
  let message = '🍔 *NUEVO PEDIDO - HUSKY DRAGO BURGERS*\n\n';
  
  cart.forEach(item => {
    message += `▪️ ${item.quantity}x ${item.burgerName} (${item.type.toUpperCase()})\n`;
    message += `   $${item.price.toLocaleString('es-CL')} c/u\n\n`;
  });
  
  message += `━━━━━━━━━━━━━━━\n`;
  message += `💰 *TOTAL: $${getTotal().toLocaleString('es-CL')}*\n\n`;
  message += `📍 Retiro en: Balmaceda 1669, Talagante`;
  
  // ... resto del código
}
```

**Ejemplo personalizado**:
```typescript
let message = '🔥 *PEDIDO HUSKY DRAGO* 🔥\n\n';
message += '📋 *Detalle:*\n';

cart.forEach(item => {
  message += `  • ${item.quantity}x ${item.burgerName}\n`;
  message += `    Tipo: ${item.type}\n`;
  message += `    Precio: $${(item.price * item.quantity).toLocaleString('es-CL')}\n\n`;
});

message += `─────────────────\n`;
message += `💵 Total: $${getTotal().toLocaleString('es-CL')}\n\n`;
message += `⏰ Horario de retiro: _________\n`;
message += `📍 Dirección: Balmaceda 1669\n`;
message += `👤 Nombre: _________\n\n`;
message += `¡Gracias por tu pedido! 🍔`;
```

---

## 🏷️ CAMBIAR TEXTOS DE BOTONES

**Archivo**: `app/page.tsx`

### Botón principal de bienvenida
```typescript
// Busca:
<button>🍔 IR A PEDIR</button>

// Cambia a:
<button>🍔 HACER MI PEDIDO</button>
<button>🔥 ORDENAR AHORA</button>
<button>👉 PEDIR YA</button>
```

### Botón del carrito flotante
```typescript
// Busca:
<span>🛒 Ver Pedido ({cart.reduce((sum, item) => sum + item.quantity, 0)})</span>

// Cambia a:
<span>🛒 Mi Carrito ({cart.reduce((sum, item) => sum + item.quantity, 0)})</span>
```

### Botón de WhatsApp
```typescript
// Busca:
<span>📱 ENVIAR AL WHATSAPP</span>

// Cambia a:
<span>✅ CONFIRMAR PEDIDO</span>
<span>🚀 ENVIAR PEDIDO</span>
```

---

## 🖼️ AGREGAR UN LOGO

### Paso 1: Prepara tu logo
- Formato: PNG con fondo transparente
- Tamaño recomendado: 500x500px
- Nombre: `logo.png`

### Paso 2: Coloca el archivo
- Crea carpeta `public` si no existe
- Guarda `logo.png` en `/public/logo.png`

### Paso 3: Agrega el logo en la bienvenida

**Archivo**: `app/page.tsx`

Busca la sección de la pantalla de bienvenida y agrega:

```typescript
<div className="space-y-4">
  {/* ✨ NUEVO: Logo */}
  <img 
    src="/logo.png" 
    alt="Husky Drago Burgers" 
    className="w-32 h-32 mx-auto mb-4"
  />
  
  <h1 className="text-5xl md:text-6xl font-display text-drago-gold tracking-wider animate-pulse">
    HUSKY<br/>DRAGO<br/>BURGERS
  </h1>
  {/* ... resto del código */}
</div>
```

---

## 📊 AGREGAR BEBIDAS O EXTRAS

**Archivo**: `app/page.tsx`

### Opción 1: Como items del menú

Agrega en `menuItems`:
```typescript
{
  id: 'bebida',
  name: '🥤 BEBIDA',
  description: ['Coca-Cola 500ml'],
  priceSimple: 1500,
  hasDouble: false
}
```

### Opción 2: Crear sección separada

Después de los `menuItems`, agrega:
```typescript
const extras = [
  { id: 'coca', name: 'Coca-Cola 500ml', price: 1500 },
  { id: 'sprite', name: 'Sprite 500ml', price: 1500 },
  { id: 'papas-extra', name: 'Papas Extra', price: 2000 }
];
```

Luego renderízalos después de las hamburguesas.

---

## 🎯 TIPS DE PERSONALIZACIÓN

### ✅ Buenas prácticas:
- Haz un cambio a la vez
- Guarda y prueba después de cada cambio
- Mantén copias de seguridad del código original
- Prueba en el celular después de cada cambio importante

### ❌ Evita:
- Cambiar nombres de archivos
- Modificar la estructura de carpetas
- Borrar código que no entiendes
- Cambiar múltiples cosas sin probar

---

## 🔄 REVERTIR CAMBIOS

Si algo sale mal:

### Con Git:
```bash
git checkout app/page.tsx
```

### Sin Git:
- Descarga nuevamente el proyecto original
- Copia el archivo que necesites
- Vuelve a hacer tus cambios (ahora sabes qué evitar)

---

## 🆘 NECESITAS MÁS AYUDA?

Si quieres hacer una personalización específica que no está aquí:

1. Identifica qué quieres cambiar
2. Busca en los archivos usando Ctrl + F
3. Prueba cambios pequeños
4. Documenta lo que funciona

**¡La mejor forma de aprender es experimentando! 🚀**

# 🍔 HUSKY DRAGO BURGERS - SISTEMA DE PEDIDOS ONLINE

## 📦 CONTENIDO DEL PROYECTO

Este paquete contiene todo lo necesario para implementar el sistema de pedidos online de Husky Drago Burgers.

---

## 📁 ARCHIVOS INCLUIDOS

### 📄 Documentación (EMPIEZA AQUÍ)

1. **INICIO-RAPIDO.md** ⭐ **COMIENZA AQUÍ**
   - Guía de 5 pasos para tener todo funcionando en 30 minutos
   - Perfecto para comenzar sin experiencia previa

2. **README.md**
   - Documentación técnica completa
   - Características del sistema
   - Instrucciones detalladas

3. **CONFIGURACION.md**
   - Cómo abrir el proyecto en Visual Studio Code
   - Instalación de dependencias
   - Configuración inicial paso a paso

4. **DEPLOYMENT.md**
   - Guía completa de deployment en Vercel
   - Dos métodos: GitHub y CLI directo
   - Solución de problemas

5. **PERSONALIZACION.md**
   - Cómo cambiar precios, colores, textos
   - Agregar nuevas hamburguesas
   - Modificar el diseño
   - Ejemplos prácticos

### 💻 Código Fuente

```
husky-drago-burgers/
├── app/
│   ├── globals.css       # Estilos globales
│   ├── layout.tsx        # Layout de la app
│   └── page.tsx          # 🔥 APP PRINCIPAL (aquí está todo)
├── package.json          # Dependencias
├── tailwind.config.ts    # Configuración de diseño
├── tsconfig.json         # Configuración TypeScript
├── next.config.js        # Configuración Next.js
└── postcss.config.js     # Configuración PostCSS
```

---

## 🎯 CARACTERÍSTICAS IMPLEMENTADAS

### ✅ Funcionalidades Principales

- **Pantalla de Bienvenida**
  - Logo y branding de Husky Drago Burgers
  - Información del local (dirección, horario, Instagram)
  - Botón principal "IR A PEDIR"

- **Menú Interactivo**
  - 4 tipos de hamburguesas incluidas
  - Botones +/- para aumentar/disminuir cantidad
  - Opción Simple/Doble (donde aplique)
  - Contador visual de cantidad
  - Precios claramente visibles

- **Carrito de Compras**
  - Botón flotante con resumen
  - Muestra cantidad total de items
  - Muestra total a pagar
  - Actualización en tiempo real

- **Modal de Confirmación**
  - Detalle completo del pedido
  - Precio por item y total
  - Información de retiro
  - Botón de WhatsApp

- **Integración WhatsApp**
  - Mensaje prellenado automáticamente
  - Formato profesional
  - Incluye detalle completo
  - Total y dirección de retiro
  - Se abre directamente (app o web)

### 🎨 Diseño

- **Mobile-First**: Optimizado primero para celulares
- **100% Responsive**: Se adapta a cualquier pantalla
- **Colores corporativos**: Negro, dorado, naranja
- **Animaciones suaves**: Transiciones profesionales
- **UX moderna**: Fácil e intuitiva de usar

### 🔧 Tecnologías

- **Next.js 14**: Framework de React
- **TypeScript**: Código tipado y seguro
- **Tailwind CSS**: Estilos modernos
- **Vercel**: Hosting gratuito y rápido

---

## 🚀 INICIO RÁPIDO (RESUMEN)

### 1️⃣ Requisitos
- Node.js 18+ (https://nodejs.org)
- Visual Studio Code
- 30 minutos de tiempo

### 2️⃣ Instalación
```bash
# Abrir terminal en la carpeta del proyecto
npm install
```

### 3️⃣ Configurar WhatsApp
Editar `app/page.tsx` línea 177:
```typescript
const phoneNumber = '56912345678'; // TU NÚMERO
```

### 4️⃣ Probar
```bash
npm run dev
# Abrir: http://localhost:3000
```

### 5️⃣ Publicar
```bash
# Opción más simple
npm install -g vercel
vercel login
vercel --prod
```

---

## 📱 INFORMACIÓN DEL MENÚ ACTUAL

### Hamburguesas Incluidas:

1. **🔥 DRAGO BURGER**
   - Simple: $7.900
   - Doble: $8.900
   - Carne smash 100g, queso cheddar, tocino, pepinillos

2. **🐺 HUSKY BURGER**
   - Simple: $7.900
   - Carne smash 100g, queso cheddar, aros de cebolla, tocino, BBQ

3. **⭐ HUSKY CLASSIC**
   - Simple: $7.900
   - Carne smash 100g, queso cheddar, lechuga, tomate, cebolla

4. **👶 DRAGO KIDS**
   - Simple: $5.500
   - Carne 80g, queso cheddar

**Todas incluyen papas fritas**

---

## ⚙️ CONFIGURACIÓN REQUERIDA

### 🔴 CRÍTICO - ANTES DE PUBLICAR

**Número de WhatsApp**: 
- Archivo: `app/page.tsx`
- Línea: 177
- Formato: `56912345678` (sin +, espacios ni guiones)
- **ESTO ES OBLIGATORIO** - sin esto, los pedidos no llegarán

### ✅ OPCIONAL - Personalizaciones

- Precios (pueden cambiar en cualquier momento)
- Colores (personalizar branding)
- Textos (horarios, dirección, etc.)
- Hamburguesas (agregar, quitar o modificar)

Ver `PERSONALIZACION.md` para detalles.

---

## 📖 GUÍAS DISPONIBLES

### Para Principiantes:
1. Leer `INICIO-RAPIDO.md` (5 pasos, 30 minutos)
2. Seguir paso a paso
3. Si algo falla, ver "Problemas Comunes" en el mismo archivo

### Para Usuarios con Experiencia:
1. Leer `README.md` (documentación completa)
2. Ejecutar `npm install`
3. Configurar WhatsApp en `app/page.tsx`
4. Deploy con Vercel

### Para Personalización:
1. Leer `PERSONALIZACION.md`
2. Buscar el elemento que quieres cambiar
3. Copiar el ejemplo
4. Modificar según necesidad

---

## 🎯 FLUJO DE USO (CLIENTE)

1. Cliente entra a la URL de la app
2. Ve pantalla de bienvenida
3. Click en "IR A PEDIR"
4. Navega por el menú
5. Usa botones +/- para agregar hamburguesas
6. Ve el total en el botón flotante
7. Click en "Ver Pedido"
8. Revisa el resumen en el modal
9. Click en "ENVIAR AL WHATSAPP"
10. WhatsApp se abre con mensaje prellenado
11. Cliente solo presiona enviar
12. ✅ Pedido recibido por el negocio

---

## 💰 COSTOS

- **Desarrollo**: ✅ Incluido (este proyecto)
- **Hosting**: ✅ GRATIS (Vercel - hasta 100GB/mes)
- **Dominio**: 💰 Opcional ($10-15/año)
- **Mantenimiento**: ✅ Mínimo (solo actualizar precios si cambian)

---

## 🔐 SEGURIDAD Y PRIVACIDAD

- ✅ No requiere login de clientes
- ✅ No almacena datos personales
- ✅ No procesa pagos (todo por WhatsApp)
- ✅ HTTPS automático (Vercel)
- ✅ Sin cookies de terceros

---

## 📊 MÉTRICAS Y ANÁLISIS

Vercel incluye automáticamente:
- Número de visitas
- Páginas vistas
- Países de origen
- Dispositivos usados

Accede desde el dashboard de Vercel.

---

## 🔄 ACTUALIZAR LA APP

### Si usaste GitHub:
```bash
# Haz cambios en VS Code
git add .
git commit -m "Actualización de precios"
git push
# Vercel detecta y deploya automáticamente
```

### Si usaste CLI directo:
```bash
# Haz cambios en VS Code
vercel --prod
```

---

## 🆘 SOPORTE

### Problemas Técnicos:
1. Revisa `INICIO-RAPIDO.md` → Problemas Comunes
2. Revisa `DEPLOYMENT.md` → Solución de Problemas
3. Verifica que Node.js esté instalado correctamente
4. Asegúrate de que el número de WhatsApp esté correcto

### Personalización:
1. Revisa `PERSONALIZACION.md`
2. Busca el ejemplo similar a lo que quieres hacer
3. Copia y modifica

---

## ✅ CHECKLIST FINAL

Antes de compartir la app con clientes:

- [ ] Node.js instalado
- [ ] Proyecto descargado y abierto en VS Code
- [ ] Dependencias instaladas (`npm install`)
- [ ] Número de WhatsApp configurado
- [ ] Precios verificados
- [ ] Horarios actualizados
- [ ] Dirección correcta
- [ ] App probada localmente
- [ ] Pedido de prueba funcionó
- [ ] WhatsApp se abre correctamente
- [ ] App desplegada en Vercel
- [ ] URL compartida con 2-3 amigos para probar
- [ ] Pedidos de prueba recibidos correctamente
- [ ] Todo funcionando perfecto

**Solo cuando TODOS los items estén marcados, comparte públicamente.**

---

## 📞 PRÓXIMOS PASOS RECOMENDADOS

### Día 1: Setup (Hoy)
- [ ] Instalar requisitos
- [ ] Configurar app
- [ ] Probar localmente
- [ ] Hacer deploy

### Día 2: Testing
- [ ] Compartir con amigos cercanos
- [ ] Hacer 5-10 pedidos de prueba
- [ ] Ajustar cualquier detalle
- [ ] Verificar que todo funcione

### Día 3: Launch
- [ ] Post en Instagram Stories
- [ ] Agregar link en bio
- [ ] Enviar a clientes frecuentes
- [ ] Poner QR en el local (opcional)

### Semana 1: Monitoreo
- [ ] Revisar pedidos recibidos
- [ ] Recopilar feedback
- [ ] Hacer ajustes si es necesario
- [ ] Celebrar el éxito 🎉

---

## 🌟 CARACTERÍSTICAS FUTURAS (OPCIONALES)

Ideas para implementar más adelante:

- 📅 Sistema de reserva de horario
- 💳 Integración de pagos online
- 🎨 Generador de menú visual
- 📊 Dashboard de estadísticas
- 🎁 Sistema de cupones/descuentos
- 👥 Programa de fidelidad
- ⭐ Sistema de reviews

---

## 📄 LICENCIA Y USO

Este proyecto fue desarrollado específicamente para **Husky Drago Burgers**.

Puedes:
- ✅ Usar libremente para tu negocio
- ✅ Modificar según necesites
- ✅ Compartir con tu equipo

---

## 🎉 ¡FELICITACIONES!

Tienes en tus manos un sistema de pedidos profesional, moderno y completamente funcional.

**Características destacadas:**
- 🚀 Rápido y eficiente
- 📱 Optimizado para móviles
- 💰 Económico (hosting gratis)
- 🔧 Fácil de mantener
- 🎨 Diseño profesional
- ✅ Listo para usar

---

## 📚 ORDEN RECOMENDADO DE LECTURA

Para máxima eficiencia:

1. **INICIO-RAPIDO.md** ← EMPIEZA AQUÍ
2. **README.md** (opcional, para más detalles)
3. **CONFIGURACION.md** (si tienes dudas en el setup)
4. **PERSONALIZACION.md** (cuando quieras cambiar algo)
5. **DEPLOYMENT.md** (si tienes problemas con el deploy)

---

**¿Listo para comenzar? Abre `INICIO-RAPIDO.md` y sigue los 5 pasos.**

**¡Mucho éxito con Husky Drago Burgers! 🍔🔥**

---

*Última actualización: Febrero 2026*
*Versión: 1.0.0*
*Stack: Next.js 14 + TypeScript + Tailwind CSS*

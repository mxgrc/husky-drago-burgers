# 💻 CONFIGURACIÓN INICIAL EN VISUAL STUDIO CODE

Esta guía te ayudará a abrir y configurar el proyecto en VS Code desde cero.

## 📦 PASO 0: INSTALAR LO NECESARIO

Antes de comenzar, necesitas tener instalado:

### 1. Node.js (REQUERIDO)
- Ve a https://nodejs.org
- Descarga la versión LTS (recomendada)
- Ejecuta el instalador
- Sigue los pasos (Next, Next, Finish)
- Para verificar: abre una terminal y ejecuta:
  ```bash
  node --version
  ```
  Debería mostrar algo como `v18.x.x` o superior

### 2. Visual Studio Code (REQUERIDO)
- Ve a https://code.visualstudio.com
- Descarga para tu sistema operativo
- Instala normalmente

### 3. Git (OPCIONAL - solo si vas a usar GitHub)
- Ve a https://git-scm.com
- Descarga e instala
- Para verificar:
  ```bash
  git --version
  ```

---

## 📂 PASO 1: ABRIR EL PROYECTO EN VS CODE

### Opción A: Si tienes la carpeta del proyecto

1. Abre Visual Studio Code
2. Click en "File" → "Open Folder"
3. Navega hasta la carpeta `husky-drago-burgers`
4. Click en "Seleccionar carpeta"

### Opción B: Si tienes un archivo ZIP

1. Extrae el ZIP en alguna ubicación (ej: Escritorio)
2. Abre Visual Studio Code
3. Click en "File" → "Open Folder"
4. Selecciona la carpeta extraída

---

## 🔧 PASO 2: INSTALAR DEPENDENCIAS

1. En VS Code, abre una terminal:
   - Menu: "Terminal" → "New Terminal"
   - O atajo: Ctrl + ` (tecla al lado del 1)

2. En la terminal que se abre abajo, ejecuta:
   ```bash
   npm install
   ```

3. Espera (puede tomar 1-3 minutos)
   - Verás muchas líneas de texto
   - Es normal
   - Cuando termine, verás el cursor nuevamente

---

## 📱 PASO 3: CONFIGURAR NÚMERO DE WHATSAPP

⚠️ **ESTE PASO ES CRÍTICO**

1. En VS Code, abre el archivo: `app/page.tsx`
   - Puedes buscarlo en el explorador de la izquierda
   - O presionar Ctrl + P y escribir "page.tsx"

2. Busca la línea 177 (o presiona Ctrl + G y escribe 177)
   - Verás: `const phoneNumber = '56900000000';`

3. Reemplaza el número con tu número de WhatsApp:
   ```typescript
   const phoneNumber = '56912345678'; // TU NÚMERO REAL AQUÍ
   ```

4. **Formato del número:**
   - Código de país (Chile: 56)
   - Número sin espacios, sin guiones, sin +
   - Ejemplo: `56912345678`

5. Guarda el archivo: Ctrl + S

---

## ✅ PASO 4: PROBAR LOCALMENTE

1. En la terminal de VS Code, ejecuta:
   ```bash
   npm run dev
   ```

2. Espera unos segundos hasta ver:
   ```
   ▲ Next.js 14.x.x
   - Local: http://localhost:3000
   ```

3. Abre tu navegador y ve a: `http://localhost:3000`

4. **Prueba todo:**
   - Click en "IR A PEDIR"
   - Agrega hamburguesas
   - Click en "Ver Pedido"
   - Click en "ENVIAR AL WHATSAPP"
   - Verifica que el mensaje se genere correctamente

5. Para detener el servidor:
   - En la terminal, presiona: Ctrl + C

---

## 🎨 PASO 5: PERSONALIZAR (OPCIONAL)

### Cambiar precios o descripciones

1. Abre `app/page.tsx`
2. Busca el array `menuItems` (línea ~18)
3. Modifica lo que necesites:
   ```typescript
   {
     id: 'drago',
     name: '🔥 DRAGO BURGER',
     description: [
       'Pan brioche',
       'Carne smash 100 g',
       // ... edita aquí
     ],
     priceSimple: 7900,  // Cambia el precio aquí
     priceDouble: 8900,  // Cambia el precio aquí
     hasDouble: true
   }
   ```

### Cambiar colores

1. Abre `tailwind.config.ts`
2. Modifica los colores:
   ```typescript
   colors: {
     'drago-dark': '#1a1a1a',   // Fondo oscuro
     'drago-gold': '#d4af37',   // Dorado
     'drago-orange': '#ff6b35', // Naranja
     'drago-red': '#dc2626',    // Rojo
   }
   ```

### Cambiar información del local

1. Abre `app/page.tsx`
2. Busca los textos que quieras cambiar
3. Por ejemplo, para el horario busca: "Jueves a Sábado"

---

## 🚀 PASO 6: HACER DEPLOY

Una vez que todo funcione localmente, sigue la guía:
- Abre el archivo `DEPLOYMENT.md`
- Sigue los pasos según el método que prefieras

---

## 📋 EXTENSIONES RECOMENDADAS PARA VS CODE

Estas extensiones harán tu vida más fácil (opcionales):

1. **ES7+ React/Redux/React-Native snippets**
   - Te ayuda a escribir código React más rápido

2. **Tailwind CSS IntelliSense**
   - Autocompletado para clases de Tailwind
   - Te muestra los colores

3. **Error Lens**
   - Muestra los errores inline

Para instalar:
1. Click en el ícono de extensiones (4 cuadrados en la barra izquierda)
2. Busca el nombre
3. Click en "Install"

---

## 🐛 PROBLEMAS COMUNES

### "npm: command not found"
→ Node.js no está instalado o no está en el PATH
→ Reinstala Node.js y reinicia VS Code

### "Cannot find module..."
→ Las dependencias no se instalaron
→ Ejecuta `npm install` nuevamente

### Los cambios no se reflejan
→ Asegúrate de guardar el archivo (Ctrl + S)
→ Si el servidor está corriendo, debería recargar automáticamente
→ Si no, detén el servidor (Ctrl + C) y ejecuta `npm run dev` de nuevo

### Puerto 3000 ya en uso
→ Hay otra app corriendo en ese puerto
→ Cierra otras apps de desarrollo
→ O usa otro puerto: `npm run dev -- -p 3001`

---

## 📖 ESTRUCTURA DE ARCHIVOS EXPLICADA

```
husky-drago-burgers/
│
├── app/
│   ├── globals.css          # Estilos de toda la app
│   ├── layout.tsx           # Estructura base (HTML, head, etc)
│   └── page.tsx             # 🔥 LA APP PRINCIPAL - AQUÍ ESTÁ TODO
│
├── node_modules/            # Dependencias (no tocar)
│
├── public/                  # Archivos públicos (logos, imágenes)
│
├── .gitignore              # Archivos que Git ignorará
├── next.config.js          # Configuración de Next.js
├── package.json            # Lista de dependencias
├── tailwind.config.ts      # Configuración de Tailwind
└── tsconfig.json           # Configuración de TypeScript
```

**El archivo más importante es `app/page.tsx` - ahí está toda la lógica.**

---

## ✨ TIPS FINALES

1. **Guarda seguido**: Ctrl + S es tu amigo
2. **Prueba en el celular**: Cuando el servidor esté corriendo, abre `http://TU-IP-LOCAL:3000` desde tu celular (en la misma red WiFi)
3. **Usa el formateo**: Click derecho → "Format Document" para ordenar el código
4. **No tengas miedo**: Si algo se rompe, siempre puedes volver a descargar el proyecto

---

## 🎯 CHECKLIST FINAL

Antes de hacer deploy, verifica:

- [ ] Node.js instalado y funcionando
- [ ] Proyecto abierto en VS Code
- [ ] `npm install` ejecutado exitosamente
- [ ] Número de WhatsApp configurado
- [ ] App funciona en `localhost:3000`
- [ ] Pedido de prueba funciona
- [ ] WhatsApp se abre correctamente

**¡Ahora estás listo para el deploy! 🚀**

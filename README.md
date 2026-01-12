# Face Auth Mobile - React Native App

Aplicación móvil para verificación de identidad mediante reconocimiento facial.

## 🎯 Características

- ✅ Captura facial en tiempo real
- ✅ Verificación biométrica instantánea
- ✅ Detección de ataques de presentación (PAD)
- ✅ Historial de verificaciones
- ✅ Interfaz intuitiva y moderna
- ✅ Soporte para iOS y Android

## 📋 Requisitos

- Node.js 18.x o superior
- Expo CLI
- Expo Go app en tu móvil
- Backend API accesible desde tu red

## 🚀 Instalación

```bash
# Clonar repositorio
git clone https://github.com/Emzoide/face-auth-mobile.git
cd face-auth-mobile

# Instalar dependencias
npm install

# Configurar API URL
# Editar src/services/api.ts
# Usar la IP de tu PC en la red local (no localhost)

# Iniciar Expo
npm start
```

Escanear el código QR con Expo Go.

## 🔧 Configuración

### API URL

**IMPORTANTE:** No usar `localhost` - usar la IP de tu PC en la red.

Editar `src/services/api.ts`:

```typescript
const API_URL = 'http://192.168.X.X:8000';  // IP de tu PC
```

Para encontrar tu IP:
- Windows: `ipconfig` (buscar IPv4)
- Mac/Linux: `ifconfig` o `ip addr`

## 📱 Ejecutar en Dispositivo

### Android
- Instalar Expo Go desde Play Store
- Escanear QR code

### iOS
- Instalar Expo Go desde App Store
- Escanear QR code

## 🔄 Actualizar desde Git

```bash
git pull origin main
npm install
```

## ⚠️ Solución de Problemas

### "Network request failed"
- Verificar que el backend esté corriendo
- Verificar que la IP en `API_URL` sea correcta
- Verificar que móvil y PC estén en la misma red WiFi

### Cámara no funciona
- Dar permisos de cámara a Expo Go
- Reiniciar la app

## 📄 Licencia

Proyecto de tesis - Uso académico

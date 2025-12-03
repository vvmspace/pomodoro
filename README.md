# Temporizador Pomodoro

Aplicación de temporizador para la técnica Pomodoro construida con Next.js.

## Instalación

```bash
npm install
```

## Desarrollo

```bash
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000) en el navegador.

## Compilación para producción

```bash
npm run build
npm start
```

## Estructura del proyecto

```
pom/
├── app/                    # Next.js App Router
│   ├── layout.tsx         # Layout raíz
│   ├── page.tsx           # Página principal
│   └── globals.css        # Estilos globales
├── components/             # Componentes React
│   ├── Timer.tsx          # Componente temporizador
│   ├── PomidorControls.tsx # Botones de control
│   ├── ProgressBar.tsx    # Barra de progreso
│   ├── Settings.tsx       # Modal de configuración
│   ├── About.tsx          # Modal acerca de
│   ├── FaviconChanger.tsx # Favicon dinámico
│   └── Toast.tsx          # Notificaciones toast
├── utils/                 # Utilidades
│   ├── timer.ts           # Lógica del temporizador
│   ├── storage.ts         # Ayudantes de localStorage
│   ├── sounds.ts          # Gestión de sonidos
│   ├── notifications.ts   # Notificaciones push
│   ├── locales.ts         # Localización
│   └── format.ts          # Ayudantes de formato
└── public/                # Archivos estáticos
    ├── manifest.json      # Manifiesto PWA
    ├── sw.js              # Service Worker
    └── sounds/            # Archivos de sonido
```

## Características

- Temporizador Pomodoro con intervalos configurables
- Notificaciones de sonido (usa Web Audio API si el archivo de sonido no está disponible)
- Sonido de tic de fondo
- Notificaciones push
- Seguimiento de progreso (ronda y día)
- Persistencia de estado en localStorage
- Reinicio automático de objetivos diarios después de las 6 AM
- Diseño responsivo
- Soporte PWA
- Localización (español e inglés, se pueden agregar más idiomas)
- Favicon y título del documento dinámicos

## Archivos necesarios

Para funcionalidad completa añade el archivo de sonido:
- `public/sounds/complete.mp3` - sonido de finalización de intervalo

Iconos PWA opcionales:
- `public/icon-192.png` - 192x192 píxeles
- `public/icon-512.png` - 512x512 píxeles
- `public/favicon.ico` - favicon

## Stack tecnológico

- Next.js 14
- React 18
- TypeScript
- next-pwa
- Service Workers


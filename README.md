# FÚTBOL HUB ⚽

Aplicación móvil demostrativa desarrollada con NativeScript, Angular y TypeScript. Incluye un catálogo local de jugadores, detalle, clubes, favoritos y un formulario de validación de correo. Los nombres, clubes y estadísticas son ficticios; no hay conexión a una API deportiva.

## Requisitos
- Node.js compatible con NativeScript 9 (se recomienda Node.js 20 LTS para mayor compatibilidad).
- NativeScript CLI 9.x.
- Para compilar Android: JDK compatible con la versión instalada de NativeScript y Android SDK/Build Tools configurados.

## Instalación y ejecución
Desde la carpeta del proyecto:

```bash
npm install
ns build android
ns run android
```

También están disponibles `npm run build:android` y `npm run run:android`. La compilación real requiere JDK y Android SDK instalados; no se incluye un APK.

## Estructura
- `src/app/pages/`: inicio, jugadores, detalle, clubes, favoritos y acerca del proyecto.
- `src/app/services/football.service.ts`: datos locales y operaciones de favoritos.
- `src/app/directives/valid-email.directive.ts`: validador personalizado de correo.
- `App_Resources/Android/`: recursos gráficos Android de demostración.

## Criterios demostrados en el código
1. ListView con plantilla y FlexboxLayout.
2. Navegación a la ficha del jugador con RouterExtensions.
3. Pull-to-refresh para insertar un jugador demostrativo.
4. Diálogo de acciones para cambiar la posición.
5. Mensajes Toast.
6. Enlace bidireccional `[(ngModel)]`.
7. Directiva de validación personalizada `appValidEmail`.
8. Gesto de doble toque para alternar favoritos.
9. Animación de rotación asociada al gesto.
10. Recursos XML de splash para Android (su visualización debe comprobarse en un dispositivo/emulador).

## Importante antes de entregar
Este ZIP contiene el código fuente y la configuración del proyecto, no una compilación Android verificada. Debes ejecutar `npm install` y `ns build android` en un equipo con el entorno Android configurado. Si la actividad exige evidencia de ejecución, agrega capturas tomadas de la app funcionando.

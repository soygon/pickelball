# Liguilla Pickleball

Aplicación web completa para gestionar liguillas de Pickleball a dobles en 1 sola pista.

## Características

- ✅ Gestión de 4-8 jugadores
- ✅ Generación automática de partidos con sistema americano
- ✅ Cálculo de clasificación en tiempo real
- ✅ Persistencia con IndexedDB (sin backend)
- ✅ Historial de liguillas
- ✅ Estadísticas globales y por mes
- ✅ 100% frontend (HTML, CSS, JavaScript vanilla)

## Estructura de archivos

```
├── index.html      # Estructura HTML principal
├── style.css       # Estilos completos de la aplicación
├── app.js          # Lógica de interfaz y eventos
├── db.js           # Gestión de IndexedDB
├── logic.js        # Algoritmos de emparejamiento y cálculos
└── README.md       # Este archivo
```

## Despliegue

### GitHub Pages

1. Crea un nuevo repositorio en GitHub
2. Sube todos los archivos a la rama principal
3. Ve a Settings → Pages
4. En "Source", selecciona la rama principal (main/master)
5. Haz clic en Save
6. Tu aplicación estará disponible en: `https://tu-usuario.github.io/nombre-repo/`

### Netlify

1. Ve a [netlify.com](https://netlify.com) y crea una cuenta
2. Haz clic en "Add new site" → "Deploy manually"
3. Arrastra la carpeta completa del proyecto
4. Netlify te proporcionará una URL automática

### Hosting compartido tradicional

1. Sube todos los archivos vía FTP/cPanel al directorio público (public_html, www, htdocs)
2. Asegúrate de que `index.html` esté en la raíz
3. Accede a tu dominio: `https://tu-dominio.com/`

## Uso

1. **Crear nueva liguilla**: Introduce número de jugadores → nombres → generar
2. **Introducir resultados**: Completa los marcadores de cada partido
3. **Ver clasificación**: Se actualiza automáticamente con cada resultado
4. **Guardar**: Haz clic en "Guardar liguilla" para almacenarla
5. **Historial**: Consulta liguillas anteriores con detalle completo
6. **Estadísticas**: Ve el rendimiento acumulado de cada jugador

## Requisitos técnicos

- Navegador web moderno (Chrome, Firefox, Safari, Edge)
- JavaScript habilitado
- IndexedDB habilitado (por defecto en todos los navegadores)

## Sin dependencias

Esta aplicación no requiere:
- Node.js
- npm/yarn
- Frameworks
- Backend
- Base de datos externa

Todo funciona 100% en el navegador del cliente.

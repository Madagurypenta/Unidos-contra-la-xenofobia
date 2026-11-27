# Unidos contra la Xenofobia — proyecto para Visual Studio Code

Sitio web educativo, adaptable a computadores, tablets y celulares. Está hecho con **HTML, CSS y JavaScript puro**, por lo que no necesita React, Node ni instalaciones complicadas.

## 1. Abrir el proyecto

1. Descarga y descomprime `unidos-contra-la-xenofobia.zip`.
2. Abre Visual Studio Code.
3. En VS Code, entra a **Archivo → Abrir carpeta** y selecciona la carpeta `unidos-contra-la-xenofobia`.
4. Abre `index.html`.
5. Para probarlo de forma cómoda, instala la extensión **Live Server** (Ritwick Dey), haz clic derecho sobre `index.html` y selecciona **Open with Live Server**.

También puedes abrir `index.html` directamente en el navegador, pero Live Server es mejor para probar el sitio.

## 2. Páginas incluidas

- `index.html`: portada con el mensaje “Todos merecemos respeto”, ilustración principal y accesos a las demás secciones.
- `que-es.html`: definición de xenofobia, ejemplos de cómo aparece, consecuencias y formas de actuar.
- `experiencias.html`: reflexión y testimonio familiar incluido en el proyecto.
- `consejos.html`: consejos para la vida diaria, internet y la comunidad.
- `colegios.html`: orientaciones para docentes, aulas y equipos de convivencia escolar.
- `recursos.html`: ideas de actividades educativas y generador de código QR.
- `compromiso.html`: formulario “Yo me comprometo” y mural de mensajes.

## 3. Cómo funciona el código QR

El QR necesita la dirección pública definitiva del sitio. Cuando publiques la web, copia su enlace completo (por ejemplo, `https://mi-sitio.cl`), entra a **Recursos**, pégalo en el campo y pulsa **Generar código QR**.

El QR se genera en el navegador usando una pequeña librería externa, por lo que necesitas conexión a internet al momento de crearlo. No uses `localhost`, `127.0.0.1` ni una dirección `file://`: esas direcciones no permiten que otras personas entren desde sus celulares.

## 4. Cómo funciona “Yo me comprometo”

El formulario valida el mensaje y lo muestra en el mural de ese mismo navegador. Por ahora, los mensajes se guardan con `localStorage` **solo en el dispositivo y navegador donde fueron escritos**. No se envían a internet ni se comparten automáticamente con otros visitantes.

Para que todos los visitantes puedan ver y enviar compromisos desde distintos celulares, más adelante habría que conectar el proyecto a un servidor o base de datos. No se ha simulado esa función.

## 5. Personalizar el sitio

- **Textos:** abre el archivo HTML correspondiente y cambia los párrafos o títulos.
- **Colores y diseño:** edita las variables que están al comienzo de `css/styles.css`, dentro de `:root`.
- **Ilustraciones:** los archivos SVG están dentro de `assets/`.
- **Menú, formulario y QR:** la lógica está en `js/app.js`.

## 6. Estructura de carpetas

```text
unidos-contra-la-xenofobia/
├── index.html
├── que-es.html
├── experiencias.html
├── consejos.html
├── colegios.html
├── recursos.html
├── compromiso.html
├── LEEME.md
├── css/
│   └── styles.css
├── js/
│   └── app.js
└── assets/
    ├── favicon.svg
    ├── logo.svg
    └── hero-people.svg
```

## 7. Nota importante

Este proyecto es una web educativa de demostración. Antes de publicarla, revisa los textos, confirma que las personas mencionadas autoricen el uso de sus testimonios y configura el enlace público del QR. El formulario de compromisos no tiene backend.

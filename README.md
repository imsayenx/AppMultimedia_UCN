# App Multimedia UCN

Aplicación web que carga imagen, audio y video a partir de un archivo XML, organizada con el patrón **Modelo-Vista-Controlador (MVC)**. La página no tiene ninguna ruta multimedia escrita en el HTML: todo el contenido se lee del XML y se arma con JavaScript.

Práctica de laboratorio de la asignatura **Desarrollo de Aplicaciones Multimedia 2**, Universidad Central de Nicaragua (UCN).

![Captura de la aplicación](docs/captura.png)

## Tecnologías

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black)
![XML](https://img.shields.io/badge/XML-005FAD?style=flat&logo=xml&logoColor=white)

- HTML5 semántico
- CSS3 con Grid y media queries
- JavaScript (ES6+): `fetch`, `async/await`, `DOMParser`
- XML como fuente de datos

## Estructura del proyecto

```
AppMultimedia_UCN/
├── paq_Modelo/
│   ├── datos_multimedia.xml
│   ├── images/logo.png
│   ├── audio/audio.mp3
│   └── video/video.mp4
├── paq_Controladora/
│   ├── css/estilos.css
│   └── js/app.js
└── paq_Vista/
    └── index.html
```

| Capa | Carpeta | Responsabilidad |
|------|---------|-----------------|
| Modelo | `paq_Modelo/` | Guarda los datos (XML) y los archivos multimedia. No contiene estilos. |
| Vista | `paq_Vista/` | Estructura HTML con tres contenedores vacíos identificados por `id`. |
| Controladora | `paq_Controladora/` | Lee el XML, crea las etiquetas `<img>`, `<audio>` y `<video>` y aplica los estilos. |

## Cómo funciona

1. Al cargar la página, `app.js` pide el archivo `datos_multimedia.xml` con la API Fetch.
2. La respuesta se convierte en un documento XML con `DOMParser`.
3. Se recorren los nodos `<item>` y se leen `tipo`, `titulo`, `ruta` y `descripcion`.
4. Según el tipo se crea un `<img>`, un `<audio controls>` o un `<video controls>`.
5. Cada elemento se inserta en su contenedor de la Vista (`contenedor-imagen`, `contenedor-audio`, `contenedor-video`).

Si un archivo no existe, la tarjeta muestra un aviso y el error queda registrado en la consola.

### Ejemplo de un nodo del Modelo

```xml
<item id="vid01" tipo="video">
  <titulo>Video promocional</titulo>
  <ruta>video/video.mp4</ruta>
  <descripcion>Archivo de video en formato MP4.</descripcion>
</item>
```

## Cómo ejecutarlo

El proyecto debe abrirse desde un servidor local. Si se abre `index.html` con doble clic, el navegador bloquea la lectura del XML por la política CORS.

**Con VS Code**

1. Clonar el repositorio:
   ```bash
   git clone https://github.com/imsayenx/AppMultimedia_UCN.git
   ```
2. Abrir la carpeta `AppMultimedia_UCN` en VS Code.
3. Instalar la extensión **Live Server**.
4. Clic derecho sobre `paq_Vista/index.html` → **Open with Live Server**.

**Con Python**

```bash
cd AppMultimedia_UCN
python -m http.server 5500
```

Luego abrir `http://localhost:5500/paq_Vista/index.html`.

## Verificación

- **Consola:** sin errores; muestra `[MVC] 3 elementos cargados desde /paq_Modelo/datos_multimedia.xml`.
- **Red:** todos los recursos responden con código `200`, sin errores `404`.

## Autor

**Steven Antonio Escorcia Galiz**
Ingeniería en Sistemas, UCN
GitHub: [@imsayenx](https://github.com/imsayenx)

Docente: Ing. Felipe Artola

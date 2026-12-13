'use strict';

const RUTA_MODELO = '../paq_Modelo/datos_multimedia.xml';

const CONTENEDORES = {
  imagen: 'contenedor-imagen',
  audio: 'contenedor-audio',
  video: 'contenedor-video'
};

document.addEventListener('DOMContentLoaded', iniciarApp);

async function iniciarApp() {
  const estado = document.getElementById('estado');

  try {
    const urlModelo = new URL(RUTA_MODELO, document.baseURI);
    const respuesta = await fetch(urlModelo);

    if (!respuesta.ok) {
      throw new Error(`No se pudo leer el XML (HTTP ${respuesta.status}).`);
    }

    const textoXML = await respuesta.text();

    const xml = new DOMParser().parseFromString(textoXML, 'application/xml');

    if (xml.querySelector('parsererror')) {
      throw new Error('El archivo XML tiene errores de sintaxis.');
    }

    const items = xml.querySelectorAll('multimedia > item');
    let cargados = 0;

    items.forEach((item) => {
      const datos = {
        id: item.getAttribute('id'),
        tipo: item.getAttribute('tipo'),
        titulo: leerTexto(item, 'titulo'),
        descripcion: leerTexto(item, 'descripcion'),
        ruta: new URL(leerTexto(item, 'ruta'), urlModelo).href
      };

      const contenedor = document.getElementById(CONTENEDORES[datos.tipo]);

      if (!contenedor) {
        console.warn(`Tipo de medio no reconocido: "${datos.tipo}" (id ${datos.id})`);
        return;
      }

      contenedor.replaceChildren(...crearTarjeta(datos));
      cargados++;
    });

    estado.hidden = true;
    console.info(`[MVC] ${cargados} elementos cargados desde ${urlModelo.pathname}`);
  } catch (error) {
    console.error('[MVC] Error al cargar el Modelo:', error);
    estado.textContent = `Error: ${error.message} Abra el proyecto con Live Server.`;
    estado.classList.add('estado--error');
  }
}

function leerTexto(item, etiqueta) {
  const nodo = item.querySelector(etiqueta);
  return nodo ? nodo.textContent.trim() : '';
}

function crearTarjeta(datos) {
  const tipo = crearElemento('span', 'tarjeta__tipo', datos.tipo);
  const titulo = crearElemento('h2', 'tarjeta__titulo', datos.titulo);
  const medio = crearMedio(datos);
  const descripcion = crearElemento('p', 'tarjeta__descripcion', datos.descripcion);

  return [tipo, titulo, medio, descripcion];
}

function crearMedio({ tipo, ruta, titulo }) {
  let medio;

  switch (tipo) {
    case 'imagen':
      medio = document.createElement('img');
      medio.alt = titulo;
      medio.loading = 'lazy';
      break;

    case 'audio':
      medio = document.createElement('audio');
      medio.controls = true;
      medio.preload = 'metadata';
      break;

    case 'video':
      medio = document.createElement('video');
      medio.controls = true;
      medio.preload = 'metadata';
      medio.playsInline = true;
      break;
  }

  medio.src = ruta;
  medio.title = titulo;

  medio.addEventListener('error', () => {
    console.error(`[MVC] No se pudo cargar el recurso: ${ruta}`);
    medio.replaceWith(crearElemento('p', 'tarjeta__error', `No se encontró el archivo: ${ruta}`));
  });

  return medio;
}

function crearElemento(etiqueta, clase, texto) {
  const el = document.createElement(etiqueta);
  el.className = clase;
  el.textContent = texto;
  return el;
}

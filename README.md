# Networking Academy · Maqueta Bootstrap

[Abrir la maqueta](https://alvarofierrof1.github.io/academia-bootstrap/)

Reinterpretación académica en español de [Cisco Networking Academy](https://www.cisco.com/c/m/en_sg/partners/cisco-networking-academy/index.html). La referencia redirige a la página actual de Cisco. La maqueta sigue la distribución de trece filas descrita en la práctica.

| Fila | Contenido |
|---|---|
| 1 | Navbar de tres columnas con menú desplegable, marca central y acceso a las actividades. |
| 2–3 | Portada con fotografía y texto superpuesto, seguida de la navegación por secciones. |
| 4–9 | Seis filas con tarjeta e ilustración. El orden alterna a partir de 768 px. En móvil se lee primero el texto. |
| 10–11 | Orientación sobre itinerarios e introducción a los ejercicios, ambas a ancho completo. |
| 12 | Cuatro imágenes activan cuatro paneles Collapse independientes. Pasan de cuatro columnas a una por debajo de 768 px. |
| 13 | Pie con iconos sociales y recursos. En móvil se organiza en un acordeón. |

Bootstrap 5.1.3 y Bootstrap Icons se sirven desde la carpeta assets. Abre index.html en un navegador o visita el enlace público.

## Carga de imágenes y animación

Las imágenes de las áreas y las actividades incluyen `loading="lazy"`. El navegador puede aplazar su descarga hasta que se aproximan a la zona visible. La portada se solicita de inmediato con prioridad alta. Las dimensiones declaradas reservan espacio durante la carga.

IntersectionObserver detecta cada ilustración al entrar en pantalla y activa una animación de opacidad y desplazamiento una sola vez. Se respeta la preferencia del sistema para reducir el movimiento.

[Créditos de la portada](CREDITOS.md) · [Grid de Bootstrap 5.1](https://getbootstrap.com/docs/5.1/layout/grid/) · [Documentación de loading](https://developer.mozilla.org/es/docs/Web/HTML/Element/img)

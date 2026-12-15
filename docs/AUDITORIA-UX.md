# Auditoría UX/UI — Rediseño de App de Notas

- **Repositorio:** https://github.com/Alahor-JTM/app-notas-ux
- **Página publicada:** https://Alahor-JTM.github.io/app-notas-ux

## 1. Auditoría con las 5 heurísticas de Nielsen

| Heurística | Problema en la pantalla original | Solución aplicada en el rediseño |
| :--- | :--- | :--- |
| **Visibilidad del estado** | Al agregar o borrar una nota no se mostraba ningún aviso en pantalla; el usuario no sabía si la acción ocurrió. | Se añadió una región con `role="status"` que muestra mensajes claros (`"Nota agregada."`, `"Nota eliminada."`, `"Escribe una nota antes de guardar."`) tras cada acción. |
| **Coincidencia con el mundo real** | Botones y textos genéricos o técnicos (`"Submit"`, `"Del"`) poco claros para quien toma notas rápidas. | Se usaron etiquetas cotidianas y directas (`"Guardar nota"`, `"Eliminar"`, `"Deshacer eliminación"`). |
| **Control y libertad** | Eliminar una nota borraba el contenido al instante sin posibilidad de revertir o cancelar. | Se incorporó confirmación o botón de **Deshacer** inmediato para restaurar la última nota eliminada. |
| **Prevención de errores** | Permitía enviar notas vacías o solo con espacios, generando elementos en blanco. | Se bloquea el envío si el campo está vacío o contiene solo espacios (`trim()`), deshabilitando o frenando la acción y avisando antes de agregar. |
| **Reconocer, no recordar** | El campo dependía de un `placeholder` que desaparecía al escribir y las notas no tenían agrupación ni etiquetas visibles. | Se colocó `<label for="texto-nota">` visible de forma permanente, categoría seleccionable con `<optgroup>` y estructura clara. |

## 2. Cambios justificados por leyes de usabilidad

- **Ley de Fitts:** El botón principal (`"Guardar nota"`) tiene `min-height: 44px`, ancho cómodo (`flex: 1`) y separación suficiente respecto a acciones secundarias o destructivas para facilitar el clic/toque y evitar pulsaciones accidentales.
- **Ley de Hick:** Las categorías o etiquetas de nota se agrupan en `<optgroup>` con pocas opciones visibles por bloque, reduciendo el tiempo de elección.
- **Ley de Miller:** La interfaz se organiza en bloques breves y diferenciados (formulario de creación con `<fieldset>`/`<legend>`, barra de filtro y lista de notas) para no saturar la memoria de trabajo.

## 3. Principios visuales y accesibilidad

- **Variables CSS en `:root`:** Colores (`--color-primario`, `--color-fondo`, `--color-superficie`, `--color-texto`, `--color-borde`, `--color-error`, `--color-exito`) y espaciados centralizados en `:root`.
- **Jerarquía y espaciado:** Un solo `<h1>` en toda la página y ritmos de espaciado consistentes (múltiplos de `8px`).
- **Accesibilidad (WCAG 2.2):** `<label>` asociado a cada campo, atributo `alt` descriptivo en imágenes, `:focus-visible` visible al navegar con `Tab`, contraste mínimo `>= 4.5:1` en textos y botones con `min-height: 44px`.

## 4. Capturas de Lighthouse (antes y después)

- **Antes del rediseño:** ![Captura antes](image.png)
- **Después del rediseño (Accesibilidad >= 90):** ![Captura después](image2.png)
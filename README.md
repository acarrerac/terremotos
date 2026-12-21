# ¿Hay más terremotos de lo usual?

Página web interactiva que compara los terremotos M6+ del último año (o de los últimos 30 días) con todo el registro desde 1976, usando el catálogo USGS ComCat en vivo.

**Sitio:** https://acarrerac.github.io/terremotos/

## Qué hace

- Responde con un veredicto en cinco niveles (muy por debajo, por debajo, casi promedio, activo, inusualmente activo) a partir de los percentiles 5, 25, 75 y 95 de las ventanas históricas.
- Vista de 365 días y de 30 días, con selector de fecha desde 1977.
- Gráficos de magnitud M6+ y M7+, con o sin réplicas (declustering de Zaliapin y Ben-Zion).
- Se actualiza solo: el navegador del visitante consulta el USGS directamente y renueva cada 5 minutos.

## Cómo funciona

1. El navegador descarga el catálogo USGS M6+ desde 1976 y el feed del último día.
2. Cuenta los terremotos en la ventana elegida (365 o 30 días) y en todas las ventanas equivalentes del pasado.
3. Ordena esos conteos, calcula los percentiles 5, 25, 75 y 95 y ubica el conteo actual en uno de cinco niveles.
4. Con «solo mainshocks», separa réplicas con el método de Zaliapin y Ben-Zion antes de dibujar los gráficos.

Detalle completo en [`docs/METODOLOGIA.md`](docs/METODOLOGIA.md).

## Cómo está hecho

Una sola página estática, sin servidor, sin dependencias y sin claves.

| Archivo o carpeta | Para qué sirve |
|---|---|
| `index.html` | Toda la página: estilos, lógica y gráficos (SVG) |
| `docs/METODOLOGIA.md` | Método completo y limitaciones |
| `tests/check.js` | Comprobación de sintaxis, ids y endpoints del USGS |
| `.github/workflows/tests.yml` | Ejecuta esa comprobación en cada cambio |
| `CITATION.cff` | Cómo citar este trabajo (GitHub muestra el botón «Cite this repository») |
| `LICENSE` | Licencia MIT del código |
| `.nojekyll` | Evita que GitHub Pages procese el sitio con Jekyll |
| `.gitignore` | Archivos que Git no sigue |

## Datos

- Catálogo USGS ComCat, servicio FDSN de eventos (`earthquake.usgs.gov/fdsnws/event/1/`), solo `eventtype=earthquake`, M6+.
- Feed GeoJSON del último día, para incluir eventos recientes.
- Los datos pertenecen al USGS. El navegador guarda una copia en `localStorage` para cargar más rápido.

## Probar en local

Abre `index.html` en un navegador. Si el navegador bloquea las consultas al abrir el archivo directamente, sirve la carpeta:

```bash
python -m http.server 8000
# abrir http://localhost:8000
```

## Publicar

GitHub Pages: Settings → Pages → Deploy from a branch → `main` / `(root)`.
Dominio propio: Settings → Pages → Custom domain, y un registro CNAME en tu proveedor de DNS.

## Comprobar antes de subir cambios

```bash
node tests/check.js
```

## Limitaciones

- Usa la magnitud preferida de ComCat; no reemplaza una por una las magnitudes antiguas por Mw.
- El declustering se calcula en el navegador con parámetros fijos (b = 1, d_f = 1.6).
- Solo M6+ y M7+: por debajo de M6 el catálogo no es homogéneo en el tiempo.

## Referencias

- Zaliapin, I. y Ben-Zion, Y. (2013). Earthquake clusters in southern California I: Identification and stability. *Journal of Geophysical Research: Solid Earth*, 118, 2847–2864.
- Inspirada en la página «Are there more earthquakes than usual this year?» de Earthquake Insights (stats.earthquakeinsights.com/unusual). Este código es independiente.

## Autor

Amilcar Carrera-Cevallos · Universidad Casa Grande, Guayaquil, Ecuador · ORCID 0000-0001-5554-2649

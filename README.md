# Frontend React — Financiera Efectiva

Proyecto React rediseñado visualmente para Financiera Efectiva. La intervención se limita al frontend visual; no se modificaron servicios, endpoints, hooks, rutas funcionales, autenticación ni acciones conectadas al backend.

## Referencia oficial revisada

Se tomó como referencia https://www.efectiva.com.pe/: predominio de azul institucional `#061858`, navegación limpia, enfoque en Banca por Internet, Pago Online, Cuenta de Ahorros Digital, Depósito a Plazo, Tarjeta de Débito Digital y Préstamo Efectivo.

## Alcance del rediseño

- Landing pública con hero moderno, accesos rápidos, productos, beneficios y footer institucional.
- Login de cliente con card clara, bloque visual abstracto, mensajes de seguridad y fondo moderno.
- Dashboard cliente con cards, saldos, créditos, pagos, movimientos, tablas limpias y estados visuales.
- Componentes UI con bordes redondeados, sombras suaves, badges, botones y animaciones discretas.
- Diseño responsive para escritorio y móvil.

## Paleta aplicada

- Principal: `#061858` azul institucional.
- Secundario: `#39b54a` verde digital.
- Acento: `#1fb6aa` turquesa financiero.
- Fondo suave: `#f5f8fc`.
- Texto principal: `#102033`.
- Texto secundario: `#607089`.
- Bordes: `#dbe6f2`.
- Éxito: `#16a34a`.
- Error: `#dc2626`.
- Advertencia: `#d97706`.

## Imágenes

La carpeta preparada para recursos visuales es:

```txt
public/assets/financiera-efectiva/
```

Puedes colocar ahí imágenes PNG o SVG institucionales como hero, tarjetas, banca móvil o beneficios. La interfaz no muestra rutas ni nombres de archivo. Cuando no hay imágenes, se usan bloques abstractos profesionales generados con CSS/SVG.

## Archivos visuales principales modificados

- `src/index.css`
- `src/components/ui/Logo.jsx`
- `src/components/layout/PublicHeader.jsx`
- `src/components/layout/PublicFooter.jsx`
- `src/components/layout/Header.jsx`
- `src/pages/LandingPage.jsx`
- `src/pages/LoginPage.jsx`
- `src/pages/HomePage.jsx`
- Componentes UI de cards, tablas, badges, alertas y paneles.

## Ejecución

```bash
npm install
npm run build
npm run dev
```

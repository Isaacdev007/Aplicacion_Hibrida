# Tienda Online Academica - Ionic Angular Capacitor

Proyecto universitario de app movil hibrida (Android) desarrollado con Ionic + Angular + Capacitor.

## Requisitos cubiertos

- Autenticacion simulada sin backend
- Consumo API REST simulada (JSON local por HttpClient)
- Catalogo de productos (componentes de PC)
- Carrito de compras
- Almacenamiento local con Capacitor Preferences
- Navegacion entre pantallas
- Ejecucion en navegador y preparado para Android emulador

## Credenciales demo

- estudiante@demo.com / 123456
- admin@demo.com / 123456

## Ejecutar en navegador

1. Instalar dependencias:

```bash
npm install
```

2. Levantar servidor de desarrollo:

```bash
ionic serve
```

3. Abrir en navegador:

- http://localhost:8100

## Flujo funcional esperado

1. Iniciar sesion
2. Ver catalogo en Productos
3. Abrir detalle de producto
4. Agregar al carrito
5. Revisar carrito y finalizar compra simulada
6. Ver perfil y cerrar sesion

## Ejecutar en Android (Capacitor)

1. Generar build web:

```bash
ionic build
```

2. Sincronizar proyecto Android:

```bash
npx cap sync android
```

3. Abrir Android Studio:

```bash
npx cap open android
```

4. Ejecutar en emulador desde Android Studio (Run).

## Estructura principal

- src/app/login: autenticacion simulada
- src/app/tab1: catalogo de productos
- src/app/product-detail: detalle de producto
- src/app/tab2: carrito
- src/app/tab3: perfil y logout
- src/app/services/auth.service.ts: sesion
- src/app/services/product.service.ts: catalogo
- src/app/services/cart.service.ts: carrito
- src/assets/data/products.json: API mock local

## Comandos utiles

```bash
npm run build
npm test
npx cap sync android
```

## Nota academica

No incluye backend real ni pagos reales. Se prioriza simplicidad para cumplimiento de objetivos del curso.

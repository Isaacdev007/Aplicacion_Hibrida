# Plantilla Informe APA - Proyecto Tienda Online

## 1. Portada

- Universidad
- Carrera y asignatura
- Titulo del proyecto
- Integrantes
- Docente
- Fecha

## 2. Introduccion

Describir el problema y objetivo del proyecto: construir una aplicacion movil hibrida de tienda online con Ionic, Angular y Capacitor para practicar desarrollo multiplataforma.

## 3. Objetivos

### 3.1 Objetivo general

Implementar una aplicacion tipo tienda online funcional en navegador y emulador Android.

### 3.2 Objetivos especificos

- Implementar autenticacion simulada
- Consumir una API REST simulada
- Mostrar catalogo de productos
- Implementar carrito de compras
- Persistir datos localmente
- Compilar y ejecutar con Capacitor

## 4. Descripcion del desarrollo

### 4.1 Tecnologias utilizadas

- Ionic
- Angular
- Capacitor
- Capacitor Preferences
- HttpClient (JSON local)

### 4.2 Arquitectura implementada

- Paginas: Login, Productos, Detalle, Carrito, Perfil
- Servicios: AuthService, ProductService, CartService
- Guard: AuthGuard
- Datos mock: products.json

### 4.3 Flujo de la aplicacion

1. Usuario inicia sesion
2. Navega catalogo
3. Visualiza detalle
4. Agrega productos al carrito
5. Finaliza compra simulada
6. Cierra sesion

## 5. Pruebas en navegador y emulador

### 5.1 Pruebas en navegador (ionic serve)

- Login correcto e incorrecto
- Navegacion entre tabs
- Carga de productos
- Agregar/quitar productos en carrito
- Persistencia despues de recargar

### 5.2 Pruebas en emulador Android

- Build web
- Sync con Capacitor
- Apertura en Android Studio
- Ejecucion en emulador
- Verificacion de flujo principal

## 6. Proceso de compilacion con Capacitor

Incluir comandos ejecutados:

```bash
ionic build
npx cap sync android
npx cap open android
```

## 7. Simulacion del proceso de publicacion

Describir de forma teorica/practica local:

- Generacion de APK/AAB en Android Studio
- Firma del artefacto
- Requisitos para Play Console
- Checklist previo a publicacion

## 8. Conclusiones (ABP)

- Que se aprendio del desarrollo movil hibrido
- Beneficios de separar logica por servicios
- Retos encontrados y como se resolvieron
- Mejoras futuras

## 9. Referencias

Agregar referencias en formato APA 7 de:

- Documentacion Ionic
- Documentacion Angular
- Documentacion Capacitor
- Fuentes de apoyo utilizadas

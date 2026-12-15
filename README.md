# e-Seed

Proyecto con backend en Rust (paquete `e_seed`, biblioteca y ejecutable) y frontend de escritorio con Electron.

## Requisitos

- [Rust](https://www.rust-lang.org/tools/install) (incluye `cargo`), versión 1.85 o superior (el proyecto usa la edición 2024).
- [Node.js](https://nodejs.org/) con `npm`, para el frontend.

## Uso del backend (Rust)

```sh
cargo build            # compilar
cargo run              # compilar y ejecutar
cargo test             # ejecutar los tests
cargo build --release  # compilación optimizada en target/release/
```

Otras herramientas útiles:

```sh
cargo fmt      # formatear el código
cargo clippy   # análisis estático (lints)
cargo doc --open  # generar y abrir la documentación
```

## Uso del frontend (Electron)

```sh
cd frontend
npm install --save-dev electron   # solo la primera vez
npm start                          # abrir la aplicación
```

## Estructura

```
e-Seed/
├── Cargo.toml     # configuración del proyecto y dependencias
├── Cargo.lock     # versiones exactas de las dependencias
├── src/
│   ├── lib.rs     # biblioteca: código compartido
│   ├── main.rs    # punto de entrada del ejecutable
│   └── bin/       # ejecutables adicionales (uno por archivo .rs)
├── tests/         # tests de integración
├── benches/       # benchmarks
├── examples/      # ejemplos (cargo run --example <nombre>)
└── frontend/      # aplicación de escritorio con Electron
    ├── package.json
    ├── assets/            # iconos e imágenes
    └── src/
        ├── main/          # proceso principal: ventanas y ciclo de vida
        │   └── main.js
        ├── preload/       # puente seguro entre main y renderer
        │   └── preload.js
        └── renderer/      # interfaz (HTML, CSS, JS)
            ├── index.html
            ├── renderer.js
            └── styles.css
```

El código reutilizable va en `src/lib.rs` y se usa desde el resto del proyecto con `use e_seed::...`.

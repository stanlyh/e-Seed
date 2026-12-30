# e-Seed

Proyecto con backend en Rust (paquete `e_seed`, biblioteca y ejecutable) y frontend de escritorio con Electron.

## Requisitos

- [Rust](https://www.rust-lang.org/tools/install) (incluye `cargo`), versión 1.101.0 (fijada en `backend/rust-toolchain.toml`; `rustup` la selecciona automáticamente).
- [Node.js](https://nodejs.org/) 22.12 o superior y [pnpm](https://pnpm.io/installation) 10, para el frontend.

## Uso del backend (Rust)

Desde la carpeta `backend/`:

```sh
cd backend
cargo build            # compilar
cargo run              # compilar y ejecutar
cargo test             # ejecutar los tests
cargo build --release  # compilación optimizada en target/release/
```

Otras herramientas útiles:

```sh
cargo fmt         # formatear el código
cargo clippy      # análisis estático (lints)
cargo doc --open  # generar y abrir la documentación
```

## Uso del frontend (Electron)

Desde la carpeta `frontend/`:

```sh
cd frontend
pnpm install  # instalar dependencias (solo la primera vez)
pnpm start    # abrir la aplicación
```

## Estructura

```
e-Seed/
├── README.md
├── .gitignore
├── backend/               # Rust
│   ├── Cargo.toml         # configuración y dependencias
│   ├── Cargo.lock         # versiones exactas de las dependencias
│   ├── rust-toolchain.toml # versión de Rust fijada
│   ├── src/
│   │   ├── lib.rs         # biblioteca: código compartido
│   │   ├── main.rs        # punto de entrada del ejecutable
│   │   └── bin/           # ejecutables adicionales (uno por archivo .rs)
│   ├── tests/             # tests de integración
│   ├── benches/           # benchmarks
│   └── examples/          # ejemplos (cargo run --example <nombre>)
└── frontend/              # aplicación de escritorio con Electron
    ├── package.json
    ├── pnpm-lock.yaml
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

En el backend, el código reutilizable va en `backend/src/lib.rs` y se usa desde el resto del crate con `use e_seed::...`.

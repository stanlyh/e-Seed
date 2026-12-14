//! Biblioteca del proyecto e_seed.
//!
//! Aquí va el código compartido; `main.rs`, `src/bin/`, `tests/` y
//! `examples/` lo usan con `use e_seed::...`.

/// Devuelve un saludo para el nombre dado.
pub fn saludar(nombre: &str) -> String {
    format!("Hello, {nombre}!")
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn saludo_basico() {
        assert_eq!(saludar("world"), "Hello, world!");
    }
}

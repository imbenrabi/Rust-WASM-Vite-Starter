use wasm_bindgen::prelude::*;

/// Displays a browser alert dialog.
///
/// # Arguments
///
/// * `phrase` - The message to display in the alert dialog.
#[wasm_bindgen]
unsafe extern "C" {
    pub fn alert(phrase: &str);
}

/// Returns a greeting message for the given name.
///
/// # Arguments
///
/// * `name` - The name to include in the greeting.
///
/// # Returns
///
/// A greeting string of the form "Hello, {name}!".
pub fn greeting(name: &str) -> String {
    format!("Hello, {name}!")
}

/// Greets the given name using a browser alert.
///
/// # Arguments
///
/// * `name` - The name to greet.
#[wasm_bindgen]
pub fn greet(name: &str) {
    alert(&greeting(name));
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn greeting_returns_hello_name() {
        assert_eq!(greeting("WASM"), "Hello, WASM!");
    }
}

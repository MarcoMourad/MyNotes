use tauri::{Manager, WebviewUrl, WebviewWindowBuilder};

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .setup(|app| {
            let handle = app.handle().clone();
            let window = WebviewWindowBuilder::new(app, "main", WebviewUrl::App("index.html".into()))
                .title("MyNotes")
                .inner_size(1440.0, 920.0)
                .min_inner_size(900.0, 600.0)
                .maximized(true)
                .on_new_window(move |url, _features| {
                    // Tab tear-off: same-app URLs open as independent MyNotes windows.
                    let label = format!(
                        "note-{}",
                        std::time::SystemTime::now()
                            .duration_since(std::time::UNIX_EPOCH)
                            .map(|d| d.as_millis())
                            .unwrap_or(0)
                    );
                    let _ = WebviewWindowBuilder::new(
                        &handle,
                        label,
                        WebviewUrl::External(url),
                    )
                    .title("MyNotes")
                    .inner_size(1280.0, 860.0)
                    .min_inner_size(900.0, 600.0)
                    .build();
                    tauri::webview::NewWindowResponse::Deny
                })
                .build()?;
            let _ = window.set_focus();
            Ok(())
        })
        .run(tauri::generate_context!())
        .expect("error while running MyNotes");
}

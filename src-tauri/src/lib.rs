mod commands;
mod db;

use commands::{DbConn, DbPath};
use rusqlite::Connection;
use std::sync::Mutex;

pub fn run() {
    let db_path = resolve_db_path();
    let conn = Connection::open(&db_path).expect("failed to open database");
    db::init(&conn).expect("failed to initialise schema");

    tauri::Builder::default()
        .manage(DbConn(Mutex::new(conn)))
        .manage(DbPath(db_path))
        .invoke_handler(tauri::generate_handler![
            commands::add_entry,
            commands::get_entries,
            commands::clear_entries,
            commands::nuke_database,
        ])
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}

fn resolve_db_path() -> String {
    let base = dirs::data_local_dir()
        .unwrap_or_else(|| std::path::PathBuf::from("."));
    let dir = base.join("leib-finance");
    std::fs::create_dir_all(&dir).expect("failed to create data dir");
    dir.join("finance.db").to_string_lossy().to_string()
}

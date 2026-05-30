use std::sync::Mutex;
use tauri::State;
use rusqlite::Connection;
use crate::db::{self, Entry};

pub struct DbConn(pub Mutex<Connection>);
pub struct DbPath(pub String);

const VALID_ASSETS: &[&str] = &["ETF", "BTC", "Cash"];

#[tauri::command]
pub fn add_entry(
    state: State<DbConn>,
    date: String,
    asset: String,
    amount: f64,
) -> Result<Entry, String> {
    if !VALID_ASSETS.contains(&asset.as_str()) {
        return Err(format!("unknown asset type: {asset}"));
    }
    if amount < 0.0 || amount.is_nan() {
        return Err("amount must be a non-negative number".to_string());
    }
    let conn = state.0.lock().map_err(|e| e.to_string())?;
    db::insert_entry(&conn, &date, &asset, amount).map_err(|e| e.to_string())
}

#[tauri::command]
pub fn get_entries(state: State<DbConn>) -> Result<Vec<Entry>, String> {
    let conn = state.0.lock().map_err(|e| e.to_string())?;
    db::fetch_all(&conn).map_err(|e| e.to_string())
}

#[tauri::command]
pub fn clear_entries(state: State<DbConn>) -> Result<(), String> {
    let conn = state.0.lock().map_err(|e| e.to_string())?;
    db::clear_all(&conn).map_err(|e| e.to_string())
}

/// Drops the DB connection, deletes the file, then exits the app.
#[tauri::command]
pub fn nuke_database(
    app: tauri::AppHandle,
    state: State<DbConn>,
    db_path: State<DbPath>,
) -> Result<(), String> {
    {
        // Explicitly lock and drop so SQLite releases the file handle before deletion.
        // Necessary on Windows where an open handle prevents file removal.
        let _conn = state.0.lock().map_err(|e| e.to_string())?;
    }
    std::fs::remove_file(&db_path.0).ok();
    app.exit(0);
    Ok(())
}

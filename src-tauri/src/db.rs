use rusqlite::{Connection, Result, params};
use serde::{Deserialize, Serialize};

#[derive(Debug, Serialize, Deserialize, Clone)]
pub struct Entry {
    pub id: i64,
    pub date: String,
    pub asset: String,
    pub amount: f64,
    pub created: String,
}

pub fn init(conn: &Connection) -> Result<()> {
    conn.execute_batch(
        "CREATE TABLE IF NOT EXISTS entries (
            id      INTEGER PRIMARY KEY AUTOINCREMENT,
            date    TEXT NOT NULL,
            asset   TEXT NOT NULL,
            amount  REAL NOT NULL,
            created TEXT NOT NULL
        );",
    )
}

pub fn insert_entry(conn: &Connection, date: &str, asset: &str, amount: f64) -> Result<Entry> {
    let created = chrono::Utc::now().to_rfc3339();
    conn.execute(
        "INSERT INTO entries (date, asset, amount, created) VALUES (?1, ?2, ?3, ?4)",
        params![date, asset, amount, created],
    )?;
    let id = conn.last_insert_rowid();
    Ok(Entry { id, date: date.to_string(), asset: asset.to_string(), amount, created })
}

pub fn fetch_all(conn: &Connection) -> Result<Vec<Entry>> {
    let mut stmt = conn.prepare(
        "SELECT id, date, asset, amount, created FROM entries ORDER BY date DESC, id DESC",
    )?;
    let rows = stmt.query_map([], |row| {
        Ok(Entry {
            id: row.get(0)?,
            date: row.get(1)?,
            asset: row.get(2)?,
            amount: row.get(3)?,
            created: row.get(4)?,
        })
    })?;
    rows.collect()
}

pub fn clear_all(conn: &Connection) -> Result<()> {
    conn.execute_batch("DELETE FROM entries;")?;
    Ok(())
}

#[cfg(test)]
mod tests {
    use super::*;

    fn in_memory() -> Connection {
        let conn = Connection::open_in_memory().unwrap();
        init(&conn).unwrap();
        conn
    }

    #[test]
    fn test_insert_and_fetch() {
        let conn = in_memory();
        insert_entry(&conn, "2026-05-30", "ETF", 1000.0).unwrap();
        insert_entry(&conn, "2026-05-30", "BTC", 500000.0).unwrap();
        let entries = fetch_all(&conn).unwrap();
        assert_eq!(entries.len(), 2);
        assert_eq!(entries[0].asset, "BTC");
        assert_eq!(entries[1].amount, 1000.0);
    }

    #[test]
    fn test_clear_all() {
        let conn = in_memory();
        insert_entry(&conn, "2026-05-30", "Cash", 200.0).unwrap();
        clear_all(&conn).unwrap();
        assert_eq!(fetch_all(&conn).unwrap().len(), 0);
    }
}

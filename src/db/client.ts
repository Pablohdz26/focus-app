import { openDB, type IDBPDatabase } from 'idb'
import { DB_NAME, DB_VERSION, STORE_PROFILES, STORE_BIOMETRICS } from '../constants/db'

let dbPromise: Promise<IDBPDatabase> | null = null

export function getDB(): Promise<IDBPDatabase> {
  if (!dbPromise) {
    dbPromise = openDB(DB_NAME, DB_VERSION, {
      upgrade(db) {
        db.createObjectStore(STORE_PROFILES, { keyPath: 'user_id' })
        const bio = db.createObjectStore(STORE_BIOMETRICS, { keyPath: 'id' })
        bio.createIndex('by_user', 'user_id', { unique: false })
        bio.createIndex('by_date', 'date', { unique: false })
        bio.createIndex('by_user_date', ['user_id', 'date'], { unique: false })
      },
    })
  }
  return dbPromise
}

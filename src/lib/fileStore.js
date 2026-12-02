// IndexedDB storage for uploaded PPT / PPTX / PDF material files
const DB_NAME = 'learnquest_files'
const STORE_NAME = 'materials'
const DB_VERSION = 1

function openDB() {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, DB_VERSION)
    req.onupgradeneeded = () => {
      const db = req.result
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME, { keyPath: 'id' })
      }
    }
    req.onsuccess = () => resolve(req.result)
    req.onerror = () => reject(req.error)
  })
}

export async function saveUploadedFile(id, file) {
  const db = await openDB()
  const arrayBuffer = await file.arrayBuffer()
  const record = {
    id: String(id),
    name: file.name,
    type: file.type || 'application/vnd.openxmlformats-officedocument.presentationml.presentation',
    size: file.size,
    data: arrayBuffer,
    updatedAt: new Date().toISOString(),
  }
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readwrite')
    tx.objectStore(STORE_NAME).put(record)
    tx.oncomplete = () => resolve({ id: record.id, name: record.name, type: record.type, size: record.size })
    tx.onerror = () => reject(tx.error)
  })
}

export async function getUploadedFile(id) {
  const db = await openDB()
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readonly')
    const req = tx.objectStore(STORE_NAME).get(String(id))
    req.onsuccess = () => resolve(req.result || null)
    req.onerror = () => reject(req.error)
  })
}

export async function deleteUploadedFile(id) {
  const db = await openDB()
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readwrite')
    tx.objectStore(STORE_NAME).delete(String(id))
    tx.oncomplete = () => resolve()
    tx.onerror = () => reject(tx.error)
  })
}

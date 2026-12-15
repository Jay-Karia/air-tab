export interface PairingData {
    instanceId: string;
    secretKey: string;
    browser: string;
    platform: string;
}

const DB_NAME = "airtab";
const STORE_NAME = "pairing";

function openDB(): Promise<IDBDatabase> {
    return new Promise((res, reject) => {
        const req = indexedDB.open(DB_NAME, 1);

        req.onupgradeneeded = () => {
            const db = req.result;
            if (!db.objectStoreNames.contains(STORE_NAME))
                db.createObjectStore(STORE_NAME);
        };

        req.onsuccess = () => res(req.result);
        req.onerror = () => reject(req.error);
    });
}

export async function savePairing(data: PairingData): Promise<void> {
    const db = await openDB();
    return new Promise((res, reject) => {
        const tx = db.transaction(STORE_NAME, "readwrite");
        tx.objectStore(STORE_NAME).put(data, "current");
        tx.oncomplete = () => {
            db.close();
            res();
        };
        tx.onerror = () => {
            db.close();
            reject(tx.error);
        };
    });
}

export async function loadPairing(): Promise<PairingData | null> {
  const db = await openDB();
  return new Promise((res, reject) => {
    const tx = db.transaction(STORE_NAME, "readonly");
    const req = tx.objectStore(STORE_NAME).get("current");
    req.onsuccess = () => {
      db.close();
      res((req.result as PairingData) ?? null);
    };
    req.onerror = () => {
      db.close();
      reject(req.error);
    };
  });
}

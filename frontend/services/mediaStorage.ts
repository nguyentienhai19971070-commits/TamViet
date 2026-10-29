// Dịch vụ lưu trữ và nén ảnh chân dung an toàn với IndexedDB
const DB_NAME = 'TamVietMediaDB';
const DB_VERSION = 1;
const STORE_NAME = 'portraits';

class MediaStorageService {
  private dbPromise: Promise<IDBDatabase> | null = null;

  private getDB(): Promise<IDBDatabase> {
    if (this.dbPromise) return this.dbPromise;

    this.dbPromise = new Promise((resolve, reject) => {
      if (typeof window === 'undefined' || !window.indexedDB) {
        reject(new Error('IndexedDB không khả dụng trên trình duyệt này.'));
        return;
      }

      const request = window.indexedDB.open(DB_NAME, DB_VERSION);

      request.onupgradeneeded = () => {
        const db = request.result;
        if (!db.objectStoreNames.contains(STORE_NAME)) {
          db.createObjectStore(STORE_NAME, { keyPath: 'id' });
        }
      };

      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });

    return this.dbPromise;
  }

  // Tải ảnh vào IndexedDB và trả về ID nhận diện
  public async saveImage(fileOrDataUrl: File | string, customId?: string): Promise<string> {
    const id = customId || `portrait_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`;
    let dataUrl: string;

    if (typeof fileOrDataUrl === 'string') {
      dataUrl = fileOrDataUrl;
    } else {
      dataUrl = await this.fileToDataUrl(fileOrDataUrl);
    }

    // Tự động nén và chuẩn hóa tỉ lệ nếu cần
    const optimized = await this.optimizeImage(dataUrl, 600, 600, 0.88);

    try {
      const db = await this.getDB();
      await new Promise<void>((resolve, reject) => {
        const tx = db.transaction(STORE_NAME, 'readwrite');
        const store = tx.objectStore(STORE_NAME);
        const putReq = store.put({
          id,
          dataUrl: optimized,
          updatedAt: new Date().toISOString()
        });
        putReq.onsuccess = () => resolve();
        putReq.onerror = () => reject(putReq.error);
      });
    } catch (e) {
      console.warn('Lưu IndexedDB lỗi, dự phòng tạm bằng memory:', e);
    }

    return optimized;
  }

  public async getImage(idOrUrl: string): Promise<string | null> {
    if (!idOrUrl) return null;
    if (idOrUrl.startsWith('data:') || idOrUrl.startsWith('http://') || idOrUrl.startsWith('https://')) {
      return idOrUrl;
    }

    try {
      const db = await this.getDB();
      return new Promise<string | null>((resolve) => {
        const tx = db.transaction(STORE_NAME, 'readonly');
        const store = tx.objectStore(STORE_NAME);
        const getReq = store.get(idOrUrl);
        getReq.onsuccess = () => {
          if (getReq.result && getReq.result.dataUrl) {
            resolve(getReq.result.dataUrl);
          } else {
            resolve(null);
          }
        };
        getReq.onerror = () => resolve(null);
      });
    } catch {
      return null;
    }
  }

  public async deleteImage(id: string): Promise<void> {
    try {
      const db = await this.getDB();
      await new Promise<void>((resolve, reject) => {
        const tx = db.transaction(STORE_NAME, 'readwrite');
        const store = tx.objectStore(STORE_NAME);
        const delReq = store.delete(id);
        delReq.onsuccess = () => resolve();
        delReq.onerror = () => reject(delReq.error);
      });
    } catch (e) {
      console.error('Lỗi khi xóa ảnh:', e);
    }
  }

  private fileToDataUrl(file: File): Promise<string> {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = () => reject(reader.error);
      reader.readAsDataURL(file);
    });
  }

  // Tối ưu hóa dung lượng ảnh phía client bằng HTML5 Canvas
  public optimizeImage(dataUrl: string, maxWidth = 600, maxHeight = 600, quality = 0.88): Promise<string> {
    return new Promise((resolve) => {
      const img = document.createElement('img');
      img.onload = () => {
        let { width, height } = img;
        if (width > height) {
          if (width > maxWidth) {
            height = Math.round((height * maxWidth) / width);
            width = maxWidth;
          }
        } else {
          if (height > maxHeight) {
            width = Math.round((width * maxHeight) / height);
            height = maxHeight;
          }
        }

        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(dataUrl);
          return;
        }

        ctx.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL('image/jpeg', quality));
      };
      img.onerror = () => resolve(dataUrl);
      img.src = dataUrl;
    });
  }
}

export const mediaStorage = new MediaStorageService();

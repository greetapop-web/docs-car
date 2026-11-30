// ตัวช่วยให้ติดตั้งเป็นแอปได้ (Android) - ไม่เก็บข้อมูลใดๆ ไว้ในเครื่อง ข้อมูลจริงอยู่ใน Google Sheets/Drive ของเจ้าของเท่านั้น
self.addEventListener('install', e => self.skipWaiting());
self.addEventListener('activate', e => self.clients.claim());
self.addEventListener('fetch', () => {});

# Incident Management Panel

Real-time incident tracking dashboard.

---

## Tech Stack

- **Backend:** Node.js + NestJS
- **Frontend:** Next.js 14 + TailwindCSS
- **Database:** PostgreSQL + TypeORM
- **Real-time:** Socket.IO

---

## Kurulum

**Gereksinimler:** Node.js 20+, PostgreSQL 15+

**Backend**
```bash
cd backend
npm install
cp .env.example .env   # db bilgilerini duzenle
npm run start:dev
```

**Frontend**
```bash
cd frontend
npm install
cp .env.local.example .env.local
npm run dev
```

Frontend: http://localhost:3000 | Backend: http://localhost:3001

---

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /incidents | Create incident |
| GET | /incidents | List with pagination + filters |
| GET | /incidents/:id | Get single incident |
| PATCH | /incidents/:id | Update status / severity / description |
| DELETE | /incidents/:id | Delete incident |

**Filters for GET /incidents:** `page`, `limit`, `status`, `severity`, `service`

---

## Architecture

NestJS backend with TypeORM for PostgreSQL. Socket.IO gateway emits events (`incident:created`, `incident:updated`, `incident:deleted`) on every change. The Next.js frontend listens and updates the UI in real time — no polling.

---

## Varsayımlar

- Auth bu scope'a dahil değil
- TypeORM'da `synchronize: true` kullandım, prod'da migration olurdu
- `service` alanı serbest metin, frontend'de yaygın seçenekleri dropdown olarak verdim
- StatsBar şu an sadece yüklenen sayfadaki incident'ları sayıyor, ideali API'den toplam gelirdi

---

## Daha fazla zaman olsaydı

- JWT auth
- Migration dosyaları
- Service layer için unit testler
- Write endpoint'lerine rate limiting
- StatsBar'ın gerçek toplam sayıları göstermesi

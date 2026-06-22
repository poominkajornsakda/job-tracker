# JobTrail — Job Application Tracker

เว็บแอปสำหรับบันทึกและติดตามการสมัครงาน สร้างด้วย React + TypeScript (Frontend) และ Node.js + Express + Prisma (Backend) ตาม Spec ที่กำหนด

```
job-tracker/
├── backend/   → REST API (Express + TypeScript + Prisma + PostgreSQL)
└── frontend/  → Web App (React + TypeScript + Vite + Tailwind)
```

---

## ภาพรวมแต่ละ Step

| Step | สิ่งที่ทำ | อยู่ที่ |
|---|---|---|
| 1 | Folder Structure | `backend/src/{controllers,routes,middleware,services,utils}`, `frontend/src/{components,pages,layouts,services,hooks,types}` |
| 2 | Setup Backend | `backend/src/app.ts`, `server.ts`, `package.json` |
| 3 | Database + Prisma | `backend/prisma/schema.prisma` (model `User`, `JobApplication`) |
| 4 | Authentication | `backend/src/{services,controllers,routes}/auth.*`, JWT + bcryptjs |
| 5 | API | `backend/src/routes/{auth,job,dashboard}.routes.ts` |
| 6 | Frontend | `frontend/src/pages/*`, `components/*` |
| 7 | เชื่อม Frontend ↔ Backend | `frontend/src/services/*.ts` (Axios + JWT interceptor) |
| 8 | ทดสอบระบบ | `backend/src/__tests__/*.test.ts` (Jest + Supertest) |
| 9 | Deploy | ดูหัวข้อ "Deployment" ด้านล่าง |

---

## 1. การ Run โปรเจกต์ (Local Development)

### Backend

```bash
cd backend
cp .env.example .env
# แก้ไข DATABASE_URL ใน .env ให้ชี้ไปที่ PostgreSQL ของคุณ
# เช่น postgresql://postgres:password@localhost:5432/job_tracker

npm install
npx prisma generate          # generate Prisma Client
npx prisma migrate dev --name init   # สร้างตารางใน Database
npx prisma db seed           # (ออปชัน) ใส่ข้อมูลตัวอย่าง + user ทดสอบ

npm run dev                  # รันที่ http://localhost:4000
```

ถ้ายังไม่มี PostgreSQL ในเครื่อง วิธีที่เร็วที่สุดคือสมัคร [Supabase](https://supabase.com) (ฟรี) แล้วคัดลอก Connection String มาใส่ใน `DATABASE_URL`

**Demo Login (หลัง seed):** `demo@example.com` / `Password123!`

### Frontend

```bash
cd frontend
cp .env.example .env   # ตรวจสอบว่า VITE_API_URL ชี้ไปที่ backend ถูกต้อง

npm install
npm run dev             # รันที่ http://localhost:5173
```

เปิด `http://localhost:5173` แล้วสมัครสมาชิกหรือ Login ด้วย Demo Login ด้านบน

---

## 2. คำสั่งที่ใช้บ่อย

| คำสั่ง | ใช้ที่ไหน | ทำอะไร |
|---|---|---|
| `npm run dev` | backend, frontend | รัน dev server |
| `npm run build` | backend, frontend | build สำหรับ production |
| `npm test` | backend | รัน Jest test suite |
| `npx prisma studio` | backend | เปิด GUI ดูข้อมูลใน Database |
| `npx prisma migrate dev` | backend | สร้าง/อัปเดต migration เมื่อแก้ schema |

---

## 3. Testing

โฟลเดอร์ `backend/src/__tests__/` มี 2 ไฟล์:

- **`validation.test.ts`** — ทดสอบ validation rules (ชื่อ/อีเมล/รหัสผ่านไม่ถูกต้อง), protected routes (401 เมื่อไม่มี Token), และ 404 สำหรับ route ที่ไม่มีอยู่ — mock Prisma client ไว้จึงรันได้โดยไม่ต้องต่อฐานข้อมูลจริง
- **`auth.test.ts`** — ทดสอบ business logic ของ `authService` (register/login สำเร็จ, อีเมลซ้ำ, รหัสผ่านผิด) โดย mock Prisma เช่นกัน

รันด้วย:

```bash
cd backend
npm test
```

ทั้ง 12 เทสต์ผ่านและ TypeScript compile สะอาด (`npx tsc --noEmit`) ทั้ง backend และ frontend ตรวจสอบแล้ว

---

## 4. หมายเหตุเรื่อง bcrypt

โค้ดใช้ **`bcryptjs`** (pure JavaScript) แทน `bcrypt` (native binding) เพื่อให้ install ได้ง่ายในทุก environment โดยไม่ต้อง compile native module — ความปลอดภัยเทียบเท่ากัน เปลี่ยนกลับเป็น `bcrypt` ได้ถ้าต้องการ แต่ต้องมี build tools (`python3`, `make`, `g++`) ในเครื่อง/เซิร์ฟเวอร์ที่ deploy

---

## 5. Deployment

### Database — Supabase PostgreSQL
1. สร้างโปรเจกต์ใหม่ที่ [supabase.com](https://supabase.com)
2. ไปที่ Project Settings → Database → Connection string (เลือกแบบ "Connection pooling" สำหรับ serverless)
3. คัดลอกมาใส่เป็น `DATABASE_URL` ใน backend

### Backend — Render
1. Push โค้ด `backend/` ขึ้น GitHub
2. สร้าง Web Service ใหม่บน [render.com](https://render.com) เชื่อมกับ repo
3. ตั้งค่า:
   - **Build Command:** `npm install && npx prisma generate && npm run build`
   - **Start Command:** `npx prisma migrate deploy && npm start`
   - **Environment Variables:** `DATABASE_URL`, `JWT_SECRET`, `JWT_EXPIRES_IN`, `CORS_ORIGIN` (ใส่ URL ของ frontend บน Vercel)

### Frontend — Vercel
1. Push โค้ด `frontend/` ขึ้น GitHub
2. Import โปรเจกต์ที่ [vercel.com](https://vercel.com)
3. ตั้งค่า Environment Variable: `VITE_API_URL` = URL ของ backend บน Render (เช่น `https://your-app.onrender.com/api`)
4. Deploy — Vercel จะ detect Vite project อัตโนมัติ

หลัง deploy แล้ว อย่าลืมกลับไปอัปเดต `CORS_ORIGIN` ใน backend ให้ตรงกับ URL จริงของ frontend บน Vercel

---

## 6. สรุป Tech Stack

**Frontend:** React 18, TypeScript, Vite, Tailwind CSS, React Router v6, Axios, React Hook Form, Recharts, lucide-react
**Backend:** Node.js, Express, TypeScript, Prisma ORM, PostgreSQL, JWT (jsonwebtoken), bcryptjs, express-validator
**Testing:** Jest, Supertest, ts-jest

# StudentBase — Students Table Web Application

A production-quality React + Vite application for managing student records with full CRUD, Excel export, search, pagination, and localStorage persistence.

## ✦ Features

- **View** — Paginated, sortable table with search/filter
- **Add** — Modal form with live validation
- **Edit** — Pre-filled modal form with same validation
- **Delete** — Confirmation dialog before removal
- **Loading States** — 1.2s simulated async spinner on every action
- **Excel Export** — Export all or filtered students to `.xlsx`
- **LocalStorage** — Data persists across browser sessions
- **Toast Notifications** — Success/error feedback after actions
- **Responsive** — Mobile-friendly layout

---

## ⚡ Quick Start

### Prerequisites
- Node.js ≥ 16
- npm ≥ 7

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/YOUR_USERNAME/students-table-app.git
cd students-table-app

# 2. Install dependencies
npm install

# 3. Start development server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for Production

```bash
npm run build       # Creates /dist folder
npm run preview     # Preview production build locally
```

---

## 📁 Project Structure

```
students-table-app/
├── public/
│   └── vite.svg
├── src/
│   ├── components/
│   │   ├── StudentTable.jsx    # Sortable, paginated table
│   │   ├── StudentForm.jsx     # Add / Edit modal form
│   │   ├── ConfirmDialog.jsx   # Delete confirmation modal
│   │   └── LoadingSpinner.jsx  # Full-screen loading overlay
│   ├── data/
│   │   └── students.json       # Initial seed data
│   ├── utils/
│   │   ├── exportExcel.js      # xlsx + file-saver export logic
│   │   └── validation.js       # Form validation utilities
│   ├── App.jsx                 # Root component & state
│   ├── main.jsx                # React entry point
│   └── styles.css              # Complete design system
├── index.html
├── vite.config.js
├── package.json
└── README.md
```

---

## 🚀 Deployment

### Vercel (Recommended)

**Option A — CLI:**
```bash
npm install -g vercel
vercel login
vercel         # Follow prompts; framework auto-detected as Vite
```

**Option B — GitHub integration:**
1. Push code to GitHub
2. Go to [vercel.com](https://vercel.com) → New Project
3. Import your GitHub repo
4. Framework preset: **Vite** (auto-detected)
5. Click **Deploy**

### Netlify

**Option A — Drag & drop:**
```bash
npm run build
# Drag the /dist folder to netlify.com/drop
```

**Option B — CLI:**
```bash
npm install -g netlify-cli
netlify login
npm run build
netlify deploy --prod --dir=dist
```

**Option C — GitHub integration:**
1. Push to GitHub
2. [app.netlify.com](https://app.netlify.com) → New site from Git
3. Build command: `npm run build`
4. Publish directory: `dist`
5. Deploy

---

## 📦 Dependencies

| Package | Purpose |
|---|---|
| `react` + `react-dom` | UI framework |
| `xlsx` | Excel file generation |
| `file-saver` | Trigger browser file download |
| `vite` + `@vitejs/plugin-react` | Build tooling |

---

## 🗄️ Optional Backend (NestJS + PostgreSQL)

### Architecture Overview

```
Frontend (React/Vite) ←→ NestJS REST API ←→ PostgreSQL
```

### NestJS Setup

```bash
npm install -g @nestjs/cli
nest new students-backend
cd students-backend
npm install @nestjs/typeorm typeorm pg
```

### Student Entity (`src/students/student.entity.ts`)

```typescript
import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity()
export class Student {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column({ unique: true })
  email: string;

  @Column()
  age: number;
}
```

### REST Endpoints

| Method | Path | Description |
|---|---|---|
| `GET` | `/students` | List all students |
| `GET` | `/students/:id` | Get single student |
| `POST` | `/students` | Create student |
| `PUT` | `/students/:id` | Update student |
| `DELETE` | `/students/:id` | Delete student |

### Controller (`src/students/students.controller.ts`)

```typescript
import { Controller, Get, Post, Put, Delete, Body, Param, ParseIntPipe } from '@nestjs/common';
import { StudentsService } from './students.service';
import { CreateStudentDto } from './dto/create-student.dto';

@Controller('students')
export class StudentsController {
  constructor(private readonly studentsService: StudentsService) {}

  @Get()      getAll()                                        { return this.studentsService.findAll(); }
  @Get(':id') getOne(@Param('id', ParseIntPipe) id: number)  { return this.studentsService.findOne(id); }
  @Post()     create(@Body() dto: CreateStudentDto)           { return this.studentsService.create(dto); }
  @Put(':id') update(@Param('id', ParseIntPipe) id: number, @Body() dto: CreateStudentDto) {
                                                               return this.studentsService.update(id, dto); }
  @Delete(':id') remove(@Param('id', ParseIntPipe) id: number){ return this.studentsService.remove(id); }
}
```

### PostgreSQL / TypeORM Config (`app.module.ts`)

```typescript
TypeOrmModule.forRoot({
  type: 'postgres',
  host: process.env.DB_HOST || 'localhost',
  port: 5432,
  username: process.env.DB_USER || 'postgres',
  password: process.env.DB_PASS || 'password',
  database: 'students_db',
  entities: [Student],
  synchronize: true, // disable in production
})
```

### Frontend API Integration

Replace localStorage logic in `App.jsx` with:

```javascript
const API = 'http://localhost:3000/students';

// Fetch all
const students = await fetch(API).then(r => r.json());

// Create
await fetch(API, { method: 'POST', headers: {'Content-Type':'application/json'}, body: JSON.stringify(formData) });

// Update
await fetch(`${API}/${id}`, { method: 'PUT', headers: {'Content-Type':'application/json'}, body: JSON.stringify(formData) });

// Delete
await fetch(`${API}/${id}`, { method: 'DELETE' });
```

---

## 📄 License

MIT

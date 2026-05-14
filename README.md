# Kuwait Pakistan English School — Parent Portal Demo

A professional mock website + parent portal for pitching KPES to the DEC committee.

## Features

- **Public website**: Hero, About, Admissions, Gallery, Contact sections
- **Parent portal**: Login via Supabase Auth, view attendance, homework, results, fees
- **Dark/light mode** toggle
- **PDF receipt** download (jsPDF)
- **Homework calendar** view
- **Mobile responsive**

## Tech Stack

- React (Vite)
- Supabase (Auth + Database)
- React Router
- react-hot-toast
- jsPDF

## Setup

### 1. Clone & install

```bash
npm install
```

### 2. Supabase Setup

1. Create a free project at [supabase.com](https://supabase.com)
2. Go to SQL Editor and run the SQL from `.env.example` companion doc (see below)
3. Enable **Email Auth** in Authentication → Providers
4. Create a demo user: `parent@demo.com` / `dec2026`

### 3. Environment variables

Copy `.env.example` to `.env`:

```bash
cp .env.example .env
```

Fill in your Supabase URL and anon key (found in Settings → API):

```
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key-here
```

### 4. Run

```bash
npm run dev
```

### 5. Open browser

[http://localhost:5173](http://localhost:5173)

Login with `parent@demo.com` / `dec2026`

## Database Tables

Run this in Supabase SQL Editor:

```sql
CREATE TABLE students (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name TEXT NOT NULL,
  class TEXT NOT NULL,
  section TEXT NOT NULL,
  parent_email TEXT NOT NULL UNIQUE,
  admission_no TEXT UNIQUE
);

CREATE TABLE attendance (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  student_id UUID REFERENCES students(id),
  date DATE DEFAULT CURRENT_DATE,
  status TEXT CHECK (status IN ('present', 'absent', 'late'))
);

CREATE TABLE homework (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  class TEXT NOT NULL,
  subject TEXT NOT NULL,
  description TEXT NOT NULL,
  due_date DATE NOT NULL,
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE fees (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  student_id UUID REFERENCES students(id),
  amount_KD DECIMAL(10,2) NOT NULL,
  due_date DATE NOT NULL,
  status TEXT CHECK (status IN ('paid', 'pending', 'overdue'))
);

INSERT INTO students (full_name, class, section, parent_email, admission_no) VALUES
('Ahmed Hassan', 'V', 'A', 'parent@demo.com', 'KPES-1001'),
('Fatima Hassan', 'III', 'B', 'parent@demo.com', 'KPES-1002');

INSERT INTO homework (class, subject, description, due_date) VALUES
('V', 'Math', 'Complete exercise 5.2 (page 42)', '2026-05-20'),
('V', 'Science', 'Draw and label plant cell', '2026-05-19'),
('III', 'English', 'Write 5 sentences about your family', '2026-05-19'),
('III', 'Urdu', 'Page 15 – read and learn', '2026-05-20');

INSERT INTO fees (student_id, amount_KD, due_date, status)
SELECT id, 125.00, '2026-06-15', 'pending' FROM students WHERE admission_no = 'KPES-1001'
UNION ALL
SELECT id, 125.00, '2026-06-15', 'paid' FROM students WHERE admission_no = 'KPES-1002';
```

## Deploy to Vercel

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new)

1. Push this repo to GitHub
2. Import project in Vercel
3. Add environment variables (`VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`)
4. Deploy

---

Built for KPES DEC committee pitch. All data is mock/demo.

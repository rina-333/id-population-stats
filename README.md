# Dashboard Populasi Indonesia 🇮🇩

## Deskripsi Proyek
Dashboard interaktif untuk visualisasi data populasi Indonesia dari tahun 2010–2024. 
Proyek ini dibuat sebagai bagian dari tes interview menggunakan teknologi modern seperti Vue.js 3, Express.js, dan Chart.js.

---

## 📊 Data Populasi

### Sumber Data
- **Badan Pusat Statistik (BPS)** – Statistics Indonesia  
- **Website**: https://www.bps.go.id/  
- **Periode**: 2010 – 2024 (15 tahun)  
- **Cakupan**: Populasi nasional dan 5 provinsi terbesar  

### Statistik Utama
- **Populasi 2024**: 281,190,067 jiwa  
- **Total Pertumbuhan**: +43,548,741 jiwa (18.33%)  
- **Rata-rata Pertumbuhan**: 1.04% per tahun  
- **Tren**: Pertumbuhan melambat dari 1.49% (2010) menjadi 0.71% (2024)  

---

## 🛠️ Teknologi yang Digunakan

### Frontend (Vue.js 3 + Vite)
- **Dashboard Interaktif**: Visualisasi data populasi yang responsif dan menarik  
- **Grafik Real-time**: Line & bar chart untuk tren populasi dan provinsi  
- **Kartu Statistik**: Ringkasan data terkini  
- **Selector Tahun**: Filter provinsi per tahun  
- **Tabel Detail**: Data lengkap per tahun dengan perubahan  
- **Desain Modern**: Glassmorphism + Tailwind CSS + Heroicons  
- **Design System**: Konsisten dalam warna, tipografi, dan spacing  

### Backend (Express.js + ES6)
- **RESTful API**: Endpoint lengkap untuk data populasi  
- **Arsitektur Modular**: MVC pattern dengan struktur rapi  
- **Middleware Lengkap**: Security, CORS, logging, rate limiting  
- **Error Handling**: Penanganan error komprehensif  
- **Data Nyata**: Data populasi resmi dari BPS  

---

## ⚡ Optimasi Build & Performa

### Build Configuration
- **Terser Minification**: Bundle size optimal  
- **Code Splitting**: Manual chunks untuk vendor libraries  
- **Tree Shaking**: Eliminasi dead code otomatis  
- **Source Maps**: Dinonaktifkan di production  
- **CSS Code Split**: Loading paralel lebih cepat  
- **ES2018 Target**: Modern baseline  

### Contoh Konfigurasi Vite
```js
// vite.config.js
build: {
  minify: 'terser',
  terserOptions: {
    compress: {
      drop_console: true,
      drop_debugger: true,
      passes: 2,
    },
    format: { comments: false },
  }
}
```

### Konfigurasi Tailwind CSS
```js
// tailwind.config.js
export default {
  content: ['./index.html', './src/**/*.{vue,js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: { 50: '#eff6ff', 500: '#3b82f6', 600: '#2563eb' },
        secondary: { 50: '#f0f9ff', 500: '#06b6d4', 600: '#0891b2' }
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'slide-up': 'slideUp 0.3s ease-out'
      }
    }
  }
}
```

---

## 🏃 Cara Menjalankan

### Prasyarat
- Node.js (v18+)  
- npm atau yarn  

### Instalasi & Menjalankan
```bash
# 1. Clone repository
git clone <repository-url>
cd id-population-stats

# 2. Install dependencies backend
npm install

# 3. Install dependencies frontend
cd frontend
npm install
cd ..

# 4. Build frontend
npm run build

# 5. Jalankan server
npm run dev
```

### Perintah Build
```bash
# Development
npm run dev

# Production build (dengan Terser optimization)
npm run build

# Preview build
cd frontend && npm run preview
```

### Akses Aplikasi
- Dashboard: http://localhost:3000  
- API Docs: http://localhost:3000/api/v1  
- Health Check: http://localhost:3000/api/v1/health  
- Frontend Preview: http://localhost:5173 (Development mode)

---

## 🔗 API Endpoints

```
GET /api/v1/population
GET /api/v1/population/summary
GET /api/v1/population/growth-trends
GET /api/v1/population/:year
GET /api/v1/population/:year/provinces
GET /api/v1/population/range?startYear=2010&endYear=2024
```

### Format Response
```json
{
  "success": true,
  "data": {...},
  "message": "Data populasi Indonesia berhasil diambil"
}
```

---

## 📁 Struktur Proyek

```
intprop/
├── src/                 # Backend
│   ├── config/
│   ├── controllers/
│   ├── data/
│   ├── middleware/
│   └── routes/
├── frontend/            # Vue.js frontend
│   ├── src/components/
│   ├── src/utils/
│   └── dist/
├── server.js
├── package.json
└── README.md
```

---

## 🎯 Highlights untuk Interview
1. Clean Code Architecture (MVC, modular, error handling)  
2. Modern JavaScript (ES6+, async/await, destructuring)  
3. Vue.js 3 Best Practices (Composition API, reactivity)  
4. API Design (RESTful, konsisten response format)  
5. Security & Performance (Helmet, rate limiting, logging)  
6. Data Visualization (Chart.js, responsive, interactive)  
7. Modern CSS (Tailwind, animations, responsive design)  
8. Code Quality (ESLint + Prettier, environment configs)  
9. Real Data Implementation (BPS, 15 tahun, data provinsi)  
10. Build Optimization (Terser, tree shaking, code splitting)  

---

## 👨‍💻 Catatan Developer
Proyek ini dikembangkan sebagai demonstrasi kemampuan full-stack development dengan fokus pada:
- Arsitektur bersih & kode modular  
- JavaScript modern & Vue.js 3  
- RESTful API design  
- Visualisasi data dengan Chart.js  
- Implementasi data nyata dari BPS  
- Dokumentasi profesional  

---

**Dibuat untuk Interview Test – Demonstrasi Kemampuan Full-Stack Development**
**Oleh [Gusrinawati]**
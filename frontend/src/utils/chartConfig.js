/**
 * Utilitas Konfigurasi Chart.js
 * Mengelola registrasi komponen Chart.js secara global untuk aplikasi
 *
 * @description File ini mengimpor dan mendaftarkan semua komponen Chart.js
 * yang diperlukan untuk membuat grafik dalam aplikasi dashboard populasi Indonesia
 */
import {
  Chart as ChartJS,
  CategoryScale, // Skala kategori untuk sumbu X
  LinearScale, // Skala linear untuk sumbu Y
  PointElement, // Elemen titik untuk grafik garis
  LineElement, // Elemen garis untuk grafik garis
  BarElement, // Elemen bar untuk grafik batang
  LineController, // Pengontrol untuk grafik garis
  BarController, // Pengontrol untuk grafik batang
  Title, // Komponen judul grafik
  Tooltip, // Komponen tooltip saat hover
  Legend, // Komponen legenda grafik
  Filler, // Komponen untuk mengisi area di bawah garis
} from 'chart.js'

/**
 * Mendaftarkan semua komponen Chart.js secara global
 * Ini memastikan bahwa semua tipe grafik (line, bar) dapat digunakan
 * di seluruh aplikasi tanpa perlu registrasi ulang di setiap komponen
 */
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  LineController,
  BarController,
  Title,
  Tooltip,
  Legend,
  Filler
)

export default ChartJS

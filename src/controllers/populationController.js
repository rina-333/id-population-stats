/**
 * Kontroler Data Populasi Indonesia
 * Mengelola logika bisnis untuk endpoint API data populasi Indonesia
 *
 * @description File ini berisi fungsi-fungsi kontroler yang menangani
 * permintaan HTTP untuk data populasi Indonesia dari tahun 2010-2024
 */
import {
  indonesianPopulationData,
  demographicInsights,
} from "../data/populationData.js";

/**
 * Mengambil semua data populasi Indonesia
 *
 * @description Fungsi ini mengembalikan seluruh dataset populasi Indonesia
 * beserta insights demografis dalam format JSON
 *
 * @param {Object} req - Request object dari Express
 * @param {Object} res - Response object dari Express
 * @returns {Object} JSON response berisi data populasi dan insights
 */
export const getAllPopulationData = (req, res) => {
  try {
    res.json({
      success: true,
      data: indonesianPopulationData,
      insights: demographicInsights,
      message: "Data populasi Indonesia berhasil diambil",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: "Gagal mengambil data populasi",
      message: error.message,
    });
  }
};

/**
 * Mengambil data populasi berdasarkan tahun tertentu
 *
 * @description Fungsi ini mencari dan mengembalikan data populasi
 * untuk tahun yang diminta melalui parameter URL
 *
 * @param {Object} req - Request object dengan parameter year
 * @param {Object} res - Response object dari Express
 * @returns {Object} JSON response berisi data populasi tahun tertentu
 */
export const getPopulationByYear = (req, res) => {
  try {
    // Mengambil parameter tahun dari URL
    const { year } = req.params;

    // Mencari data populasi berdasarkan tahun yang diminta
    const yearData = indonesianPopulationData.find(
      (data) => data.year === parseInt(year)
    );

    // Jika data tidak ditemukan, kembalikan error 404
    if (!yearData) {
      return res.status(404).json({
        success: false,
        error: "Data tidak ditemukan",
        message: `Data populasi untuk tahun ${year} tidak ditemukan`,
      });
    }

    // Kembalikan data populasi yang ditemukan
    res.json({
      success: true,
      data: yearData,
      message: `Data populasi tahun ${year} berhasil diambil`,
    });
  } catch (error) {
    // Tangani error server internal
    res.status(500).json({
      success: false,
      error: "Gagal mengambil data populasi",
      message: error.message,
    });
  }
};

/**
 * Mengambil data populasi dalam rentang tahun tertentu
 *
 * @description Fungsi ini memfilter dan mengembalikan data populasi
 * berdasarkan rentang tahun yang diberikan via query parameters
 *
 * @param {Object} req - Request object dengan query startYear dan endYear
 * @param {Object} res - Response object dari Express
 * @returns {Object} JSON response berisi data populasi dalam rentang tahun
 */
export const getPopulationByYearRange = (req, res) => {
  try {
    // Mengambil parameter tahun awal dan akhir dari query string
    const { startYear, endYear } = req.query;

    // Validasi parameter wajib
    if (!startYear || !endYear) {
      return res.status(400).json({
        success: false,
        error: "Parameter hilang",
        message: "Parameter startYear dan endYear wajib diisi",
      });
    }

    // Filter data berdasarkan rentang tahun
    const filteredData = indonesianPopulationData.filter(
      (data) =>
        data.year >= parseInt(startYear) && data.year <= parseInt(endYear)
    );

    // Kembalikan data yang telah difilter
    res.json({
      success: true,
      data: filteredData,
      count: filteredData.length,
      message: `Data populasi dari ${startYear} sampai ${endYear} berhasil diambil`,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: "Failed to retrieve population data",
      message: error.message,
    });
  }
};

/**
 * Mengambil data tren tingkat pertumbuhan populasi
 *
 * @description Fungsi ini mengembalikan data tingkat pertumbuhan populasi
 * per tahun beserta insights tentang pola pertumbuhan
 *
 * @param {Object} req - Request object dari Express
 * @param {Object} res - Response object dari Express
 * @returns {Object} JSON response berisi data tren pertumbuhan dan insights
 */
export const getGrowthRateTrends = (req, res) => {
  try {
    // Ekstrak data tahun, tingkat pertumbuhan, dan populasi
    const growthRates = indonesianPopulationData.map((data) => ({
      year: data.year,
      growthRate: data.growthRate,
      population: data.population,
    }));

    // Kembalikan data tren dengan insights demografis
    res.json({
      success: true,
      data: growthRates,
      insights: {
        averageGrowthRate: demographicInsights.averageGrowthRate,
        peakGrowthYear: demographicInsights.peakGrowthYear,
        lowestGrowthYear: demographicInsights.lowestGrowthYear,
      },
      message: "Data tren tingkat pertumbuhan berhasil diambil",
    });
  } catch (error) {
    // Tangani error server internal
    res.status(500).json({
      success: false,
      error: "Gagal mengambil data tren pertumbuhan",
      message: error.message,
    });
  }
};

/**
 * Mengambil data populasi provinsi berdasarkan tahun
 *
 * @description Fungsi ini mengembalikan data populasi provinsi untuk tahun tertentu.
 * Bisa mengembalikan semua provinsi atau provinsi spesifik jika parameter province disediakan
 *
 * @param {Object} req - Request object dengan parameter year dan opsional province
 * @param {Object} res - Response object dari Express
 * @returns {Object} JSON response berisi data populasi provinsi
 */
export const getProvinceData = (req, res) => {
  try {
    // Ambil parameter tahun dan provinsi (opsional) dari URL
    const { year, province } = req.params;

    // Cari data untuk tahun yang diminta
    const yearData = indonesianPopulationData.find(
      (data) => data.year === parseInt(year)
    );

    // Validasi apakah data tahun tersedia
    if (!yearData) {
      return res.status(404).json({
        success: false,
        error: "Tahun tidak ditemukan",
        message: `Data untuk tahun ${year} tidak ditemukan`,
      });
    }

    // Jika parameter provinsi disediakan, cari provinsi spesifik
    if (province) {
      const provinceData = yearData.provinces.find((p) =>
        p.name.toLowerCase().includes(province.toLowerCase())
      );

      // Validasi apakah provinsi ditemukan
      if (!provinceData) {
        return res.status(404).json({
          success: false,
          error: "Provinsi tidak ditemukan",
          message: `Data provinsi ${province} untuk tahun ${year} tidak ditemukan`,
        });
      }

      // Kembalikan data provinsi spesifik
      res.json({
        success: true,
        data: {
          year: yearData.year,
          province: provinceData,
        },
        message: `Data populasi ${province} tahun ${year} berhasil diambil`,
      });
    } else {
      // Kembalikan semua data provinsi untuk tahun tersebut
      res.json({
        success: true,
        data: {
          year: yearData.year,
          provinces: yearData.provinces,
        },
        message: `Data populasi provinsi tahun ${year} berhasil diambil`,
      });
    }
  } catch (error) {
    // Tangani error server internal
    res.status(500).json({
      success: false,
      error: "Gagal mengambil data provinsi",
      message: error.message,
    });
  }
};

/**
 * Mengambil ringkasan statistik populasi Indonesia
 *
 * @description Fungsi ini menghitung dan mengembalikan statistik ringkasan
 * dari dataset populasi Indonesia, termasuk perubahan populasi, tingkat pertumbuhan,
 * dan insights demografis lainnya
 *
 * @param {Object} req - Request object dari Express
 * @param {Object} res - Response object dari Express
 * @returns {Object} JSON response berisi statistik ringkasan lengkap
 */
export const getSummaryStatistics = (req, res) => {
  try {
    // Hitung total tahun data yang tersedia
    const totalYears = indonesianPopulationData.length;

    // Ambil data terbaru dan terlama untuk perbandingan
    const latestData = indonesianPopulationData[totalYears - 1];
    const earliestData = indonesianPopulationData[0];

    // Buat objek ringkasan statistik komprehensif
    const summary = {
      totalYears, // Total tahun data tersedia
      dataRange: {
        start: earliestData.year, // Tahun mulai data
        end: latestData.year, // Tahun akhir data
      },
      populationChange: {
        initial: earliestData.population, // Populasi awal
        latest: latestData.population, // Populasi terkini
        difference: latestData.population - earliestData.population, // Selisih absolut
        percentageChange: // Persentase perubahan
        (
          ((latestData.population - earliestData.population) /
            earliestData.population) *
          100
        ).toFixed(2),
      },
      growthRateChange: {
        initial: earliestData.growthRate, // Tingkat pertumbuhan awal
        latest: latestData.growthRate, // Tingkat pertumbuhan terkini
        difference: (latestData.growthRate - earliestData.growthRate).toFixed(
          2
        ), // Perubahan tingkat pertumbuhan
      },
      insights: demographicInsights, // Insights demografis tambahan
    };

    // Kembalikan ringkasan statistik
    res.json({
      success: true,
      data: summary,
      message: "Ringkasan statistik populasi berhasil diambil",
    });
  } catch (error) {
    // Tangani error server internal
    res.status(500).json({
      success: false,
      error: "Gagal mengambil ringkasan statistik",
      message: error.message,
    });
  }
};

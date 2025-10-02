<template>
  <div class="chart-wrapper">
    <canvas :id="chartId" width="400" height="200"></canvas>
  </div>
</template>

<script setup>
  /**
   * Komponen Grafik Populasi Indonesia
   *
   * @description Komponen Vue untuk menampilkan grafik garis (line chart)
   * pertumbuhan populasi Indonesia dari tahun 2010-2024
   *
   * @props {Array} data - Array data populasi per tahun
   * @props {String} chartId - ID unik untuk canvas chart
   */
  import { onMounted, watch, onBeforeUnmount } from 'vue'
  import ChartJS from '../utils/chartConfig.js'

  // Definisi props yang diterima komponen
  const props = defineProps({
    data: {
      type: Array, // Array data populasi
      required: true, // Wajib ada
    },
    chartId: {
      type: String, // ID untuk canvas element
      required: true, // Wajib ada
    },
  })

  // Instance chart yang akan dibuat
  let chartInstance = null

  /**
   * Fungsi untuk membuat atau memperbarui grafik
   *
   * @description Menghancurkan chart lama (jika ada) dan membuat chart baru
   * dengan data populasi yang telah diformat
   */
  const createChart = () => {
    // Hapus chart sebelumnya jika sudah ada
    if (chartInstance) {
      chartInstance.destroy()
    }

    // Ambil context canvas dan validasi data
    const ctx = document.getElementById(props.chartId)
    if (!ctx || !props.data.length) return

    // Ekstrak tahun dan data populasi dari props
    const years = props.data.map(item => item.year)
    const populations = props.data.map(item => item.population)

    chartInstance = new ChartJS(ctx, {
      type: 'line',
      data: {
        labels: years,
        datasets: [
          {
            label: 'Population',
            data: populations,
            borderColor: 'rgb(75, 192, 192)',
            backgroundColor: 'rgba(75, 192, 192, 0.1)',
            borderWidth: 3,
            fill: true,
            tension: 0.4,
            pointBackgroundColor: 'rgb(75, 192, 192)',
            pointBorderColor: 'rgb(255, 255, 255)',
            pointBorderWidth: 2,
            pointRadius: 5,
            pointHoverRadius: 8,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          title: {
            display: false,
          },
          legend: {
            display: false,
          },
          tooltip: {
            mode: 'index',
            intersect: false,
            backgroundColor: 'rgba(0, 0, 0, 0.8)',
            titleColor: 'white',
            bodyColor: 'white',
            borderColor: 'rgb(75, 192, 192)',
            borderWidth: 1,
            callbacks: {
              label: function (context) {
                const value = new Intl.NumberFormat('id-ID').format(context.parsed.y)
                return `Population: ${value}`
              },
            },
          },
        },
        scales: {
          x: {
            display: true,
            title: {
              display: true,
              text: 'Year',
              font: {
                size: 14,
                weight: 'bold',
              },
            },
            grid: {
              color: 'rgba(0, 0, 0, 0.1)',
            },
          },
          y: {
            display: true,
            title: {
              display: true,
              text: 'Population',
              font: {
                size: 14,
                weight: 'bold',
              },
            },
            ticks: {
              callback: function (value) {
                return new Intl.NumberFormat('id-ID', {
                  notation: 'compact',
                  maximumFractionDigits: 1,
                }).format(value)
              },
            },
            grid: {
              color: 'rgba(0, 0, 0, 0.1)',
            },
          },
        },
        interaction: {
          mode: 'nearest',
          axis: 'x',
          intersect: false,
        },
        animation: {
          duration: 1000,
          easing: 'easeInOutQuart',
        },
      },
    })
  }

  onMounted(() => {
    if (props.data && props.data.length > 0) {
      createChart()
    }
  })

  watch(
    () => props.data,
    () => {
      createChart()
    },
    { deep: true }
  )

  onBeforeUnmount(() => {
    if (chartInstance) {
      chartInstance.destroy()
    }
  })
</script>

<style scoped>
  .chart-wrapper {
    position: relative;
    height: 400px;
    width: 100%;
  }

  canvas {
    max-width: 100% !important;
    height: auto !important;
  }
</style>

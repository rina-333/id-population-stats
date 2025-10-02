<template>
  <div class="chart-wrapper">
    <canvas :id="chartId" width="400" height="200"></canvas>
  </div>
</template>

<script setup>
  import { onMounted, watch, onBeforeUnmount } from 'vue'
  import ChartJS from '../utils/chartConfig.js'

  const props = defineProps({
    data: {
      type: Array,
      required: true,
    },
    year: {
      type: Number,
      required: true,
    },
    chartId: {
      type: String,
      required: true,
    },
  })

  let chartInstance = null

  const createChart = () => {
    if (chartInstance) {
      chartInstance.destroy()
    }

    const ctx = document.getElementById(props.chartId)
    if (!ctx || !props.data.length) return

    // Sort provinces by population and take top 5
    const sortedProvinces = [...props.data].sort((a, b) => b.population - a.population).slice(0, 5)

    const provinceNames = sortedProvinces.map(item => item.name)
    const populations = sortedProvinces.map(item => item.population)

    // Generate colors for each bar
    const colors = [
      'rgba(54, 162, 235, 0.8)',
      'rgba(255, 99, 132, 0.8)',
      'rgba(255, 206, 86, 0.8)',
      'rgba(75, 192, 192, 0.8)',
      'rgba(153, 102, 255, 0.8)',
    ]

    chartInstance = new ChartJS(ctx, {
      type: 'bar',
      data: {
        labels: provinceNames,
        datasets: [
          {
            label: 'Population',
            data: populations,
            backgroundColor: colors,
            borderColor: colors.map(color => color.replace('0.8', '1')),
            borderWidth: 2,
            borderRadius: 8,
            borderSkipped: false,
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
            backgroundColor: 'rgba(0, 0, 0, 0.8)',
            titleColor: 'white',
            bodyColor: 'white',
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
              text: 'Province',
              font: {
                size: 14,
                weight: 'bold',
              },
            },
            ticks: {
              maxRotation: 45,
              minRotation: 0,
            },
            grid: {
              display: false,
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
            beginAtZero: true,
          },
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
    [() => props.data, () => props.year],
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

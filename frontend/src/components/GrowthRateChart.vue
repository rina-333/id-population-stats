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

    const years = props.data.map(item => item.year)
    const growthRates = props.data.map(item => item.growthRate)

    chartInstance = new ChartJS(ctx, {
      type: 'line',
      data: {
        labels: years,
        datasets: [
          {
            label: 'Growth Rate (%)',
            data: growthRates,
            borderColor: 'rgb(255, 99, 132)',
            backgroundColor: 'rgba(255, 99, 132, 0.1)',
            borderWidth: 3,
            fill: false,
            tension: 0.4,
            pointBackgroundColor: 'rgb(255, 99, 132)',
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
            borderColor: 'rgb(255, 99, 132)',
            borderWidth: 1,
            callbacks: {
              label: function (context) {
                return `Growth Rate: ${context.parsed.y}%`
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
              text: 'Growth Rate (%)',
              font: {
                size: 14,
                weight: 'bold',
              },
            },
            ticks: {
              callback: function (value) {
                return value + '%'
              },
            },
            grid: {
              color: 'rgba(0, 0, 0, 0.1)',
            },
            beginAtZero: true,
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

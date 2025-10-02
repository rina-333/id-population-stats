<template>
  <div class="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 p-4 lg:p-8">
    <!-- Header -->
    <header class="mb-10">
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div class="flex items-center gap-3">
          <div
            class="p-3 rounded-xl bg-gradient-to-tr from-blue-500 to-purple-500 text-white shadow-lg"
          >
            <ChartBarIcon class="h-6 w-6" />
          </div>
          <h1 class="text-3xl lg:text-4xl font-extrabold text-gray-900">
            Indonesia Population Dashboard
          </h1>
        </div>
        <div
          class="flex items-center gap-2 text-sm text-gray-600 bg-white/70 backdrop-blur rounded-full px-4 py-2 shadow"
        >
          <CalendarIcon class="h-4 w-4" />
          <span>Data: 2010–2024</span>
        </div>
      </div>
    </header>

    <!-- Loading State -->
    <div
      v-if="loading"
      class="flex flex-col items-center justify-center min-h-[60vh] text-gray-700"
    >
      <ArrowPathIcon class="h-12 w-12 animate-spin text-blue-500 mb-4" />
      <p class="text-lg font-medium">Loading population data...</p>
    </div>

    <!-- Error State -->
    <div
      v-else-if="error"
      class="max-w-md mx-auto mt-20 p-6 rounded-2xl bg-red-50 border border-red-200 shadow"
    >
      <div class="text-center">
        <ExclamationTriangleIcon class="h-12 w-12 text-red-500 mx-auto mb-4" />
        <h3 class="text-lg font-semibold text-red-800 mb-2">Error Loading Data</h3>
        <p class="text-red-700 mb-4">{{ error }}</p>
        <button
          @click="fetchData"
          class="px-5 py-2 bg-gradient-to-r from-red-500 to-red-600 text-white font-semibold rounded-lg hover:from-red-600 hover:to-red-700 transition"
        >
          <ArrowPathIcon class="h-4 w-4 inline mr-2" />
          Retry
        </button>
      </div>
    </div>

    <!-- Dashboard Content -->
    <div v-else class="space-y-8">
      <!-- Summary Cards -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <!-- Card -->
        <div
          class="p-5 bg-white/70 backdrop-blur rounded-2xl shadow-md hover:shadow-xl hover:scale-[1.02] transition"
        >
          <div class="flex items-center justify-between mb-3">
            <div class="p-3 rounded-full bg-blue-100 text-blue-600">
              <UsersIcon class="h-6 w-6" />
            </div>
            <span class="text-xs text-gray-500">Current Population</span>
          </div>
          <div class="text-3xl font-extrabold text-gray-900">
            {{ formatNumber(currentPopulation) }}
          </div>
          <div class="text-sm text-gray-600">{{ currentYear }}</div>
        </div>

        <div
          class="p-5 bg-white/70 backdrop-blur rounded-2xl shadow-md hover:shadow-xl hover:scale-[1.02] transition"
        >
          <div class="flex items-center justify-between mb-3">
            <div class="p-3 rounded-full bg-green-100 text-green-600">
              <ArrowTrendingUpIcon class="h-6 w-6" />
            </div>
            <span class="text-xs text-gray-500">Total Growth</span>
          </div>
          <div class="text-3xl font-extrabold text-gray-900">
            {{ formatNumber(totalGrowth) }}
          </div>
          <div class="text-sm text-gray-600">2010–2024</div>
        </div>

        <div
          class="p-5 bg-white/70 backdrop-blur rounded-2xl shadow-md hover:shadow-xl hover:scale-[1.02] transition"
        >
          <div class="flex items-center justify-between mb-3">
            <div class="p-3 rounded-full bg-purple-100 text-purple-600">
              <ChartBarIcon class="h-6 w-6" />
            </div>
            <span class="text-xs text-gray-500">Growth Rate</span>
          </div>
          <div class="text-3xl font-extrabold text-gray-900">{{ currentGrowthRate }}%</div>
          <div class="text-sm text-gray-600">{{ currentYear }}</div>
        </div>

        <div
          class="p-5 bg-white/70 backdrop-blur rounded-2xl shadow-md hover:shadow-xl hover:scale-[1.02] transition"
        >
          <div class="flex items-center justify-between mb-3">
            <div class="p-3 rounded-full bg-orange-100 text-orange-600">
              <CalculatorIcon class="h-6 w-6" />
            </div>
            <span class="text-xs text-gray-500">Average Growth</span>
          </div>
          <div class="text-3xl font-extrabold text-gray-900">{{ averageGrowthRate }}%</div>
          <div class="text-sm text-gray-600">Per Year</div>
        </div>
      </div>

      <!-- Charts Section -->
      <div class="grid grid-cols-1 xl:grid-cols-2 gap-6">
        <div class="p-6 bg-white/70 backdrop-blur rounded-2xl shadow-md hover:shadow-lg transition">
          <div class="flex items-center gap-2 mb-4">
            <ChartBarIcon class="h-6 w-6 text-blue-500" />
            <h3 class="text-lg font-bold text-gray-800">Population Growth Over Time</h3>
          </div>
          <PopulationChart :data="populationData" chart-id="population-chart" :key="chartKey" />
        </div>

        <div class="p-6 bg-white/70 backdrop-blur rounded-2xl shadow-md hover:shadow-lg transition">
          <div class="flex items-center gap-2 mb-4">
            <ArrowTrendingUpIcon class="h-6 w-6 text-green-500" />
            <h3 class="text-lg font-bold text-gray-800">Growth Rate Trends</h3>
          </div>
          <GrowthRateChart
            :data="populationData"
            chart-id="growth-rate-chart"
            :key="chartKey + 1"
          />
        </div>
      </div>

      <!-- Province Data -->
      <div class="p-6 bg-white/70 backdrop-blur rounded-2xl shadow-md hover:shadow-lg transition">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between mb-4 gap-4">
          <div class="flex items-center gap-2">
            <MapIcon class="h-6 w-6 text-purple-500" />
            <h3 class="text-lg font-bold text-gray-800">
              Top 5 Provinces by Population ({{ selectedYear }})
            </h3>
          </div>
          <div class="flex items-center gap-2">
            <CalendarIcon class="h-4 w-4 text-gray-500" />
            <select
              v-model="selectedYear"
              @change="updateProvinceData"
              class="px-3 py-2 rounded-lg border-gray-300 text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent shadow-sm"
            >
              <option v-for="year in availableYears" :key="year" :value="year">
                {{ year }}
              </option>
            </select>
          </div>
        </div>
        <ProvinceChart
          :data="provinceData"
          :year="selectedYear"
          chart-id="province-chart"
          :key="chartKey + 2"
        />
      </div>

      <!-- Data Table -->
      <div class="p-6 bg-white/70 backdrop-blur rounded-2xl shadow-md hover:shadow-lg transition">
        <div class="flex items-center gap-2 mb-4">
          <TableCellsIcon class="h-6 w-6 text-indigo-500" />
          <h3 class="text-lg font-bold text-gray-800">Population Data Overview</h3>
        </div>
        <div class="overflow-x-auto rounded-xl shadow-sm">
          <table class="w-full text-sm">
            <thead>
              <tr class="bg-gray-100 text-gray-600 uppercase text-xs">
                <th class="px-4 py-3 text-left">Year</th>
                <th class="px-4 py-3 text-left">Population</th>
                <th class="px-4 py-3 text-left">Growth Rate</th>
                <th class="px-4 py-3 text-left">Change</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-gray-200">
              <tr
                v-for="item in populationData.slice(-8)"
                :key="item.year"
                class="hover:bg-gray-50 transition"
              >
                <td class="px-4 py-3 font-medium text-gray-900">
                  {{ item.year }}
                </td>
                <td class="px-4 py-3 text-gray-700">
                  {{ formatNumber(item.population) }}
                </td>
                <td class="px-4 py-3">
                  <span
                    class="px-2 py-1 text-xs font-medium rounded-full"
                    :class="
                      item.growthRate > 0
                        ? 'bg-green-100 text-green-700'
                        : 'bg-red-100 text-red-700'
                    "
                  >
                    {{ item.growthRate }}%
                  </span>
                </td>
                <td class="px-4 py-3">
                  <span
                    v-if="populationData.indexOf(item) > 0"
                    :class="
                      getChangeClass(
                        item.population -
                          populationData[populationData.indexOf(item) - 1].population
                      )
                    "
                    class="flex items-center"
                  >
                    <ArrowUpIcon
                      v-if="
                        item.population >
                        populationData[populationData.indexOf(item) - 1].population
                      "
                      class="h-3 w-3 mr-1"
                    />
                    <ArrowDownIcon
                      v-else-if="
                        item.population <
                        populationData[populationData.indexOf(item) - 1].population
                      "
                      class="h-3 w-3 mr-1"
                    />
                    {{
                      formatNumber(
                        item.population -
                          populationData[populationData.indexOf(item) - 1].population,
                        true
                      )
                    }}
                  </span>
                  <span v-else>-</span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
  import { ref, onMounted, computed } from 'vue'
  import axios from 'axios'
  import PopulationChart from './PopulationChart.vue'
  import GrowthRateChart from './GrowthRateChart.vue'
  import ProvinceChart from './ProvinceChart.vue'

  import {
    ChartBarIcon,
    UsersIcon,
    ArrowTrendingUpIcon,
    CalculatorIcon,
    CalendarIcon,
    MapIcon,
    TableCellsIcon,
    ArrowPathIcon,
    ExclamationTriangleIcon,
    ArrowUpIcon,
    ArrowDownIcon,
  } from '@heroicons/vue/24/outline'

  const loading = ref(true)
  const error = ref(null)
  const populationData = ref([])
  const summaryData = ref({})
  const selectedYear = ref(2024)
  const provinceData = ref([])
  const chartKey = ref(0)

  const currentYear = computed(() => {
    const latest = populationData.value[populationData.value.length - 1]
    return latest ? latest.year : new Date().getFullYear()
  })

  const currentPopulation = computed(() => {
    const latest = populationData.value[populationData.value.length - 1]
    return latest ? latest.population : 0
  })

  const currentGrowthRate = computed(() => {
    const latest = populationData.value[populationData.value.length - 1]
    return latest ? latest.growthRate : 0
  })

  const totalGrowth = computed(() => {
    if (populationData.value.length < 2) return 0
    const first = populationData.value[0]
    const last = populationData.value[populationData.value.length - 1]
    return last.population - first.population
  })

  const averageGrowthRate = computed(() => {
    if (populationData.value.length === 0) return 0
    const sum = populationData.value.reduce((acc, item) => acc + item.growthRate, 0)
    return (sum / populationData.value.length).toFixed(2)
  })

  const availableYears = computed(() => {
    return populationData.value.map(item => item.year).sort((a, b) => b - a)
  })

  const fetchData = async () => {
    try {
      loading.value = true
      error.value = null
      const response = await axios.get('/api/v1/population')
      if (response.data.success) {
        populationData.value = response.data.data
        summaryData.value = response.data.insights
        await updateProvinceData()
        chartKey.value++
      } else {
        throw new Error(response.data.message || 'Gagal mengambil data')
      }
    } catch (err) {
      console.error('Error fetching population data:', err)
      error.value = err.response?.data?.message || err.message || 'Gagal mengambil data'
    } finally {
      loading.value = false
    }
  }

  const updateProvinceData = async () => {
    try {
      const response = await axios.get(`/api/v1/population/${selectedYear.value}/provinces`)
      if (response.data.success) {
        provinceData.value = response.data.data.provinces
      }
    } catch (err) {
      console.error('Error fetching province data:', err)
    }
  }

  const formatNumber = (number, showSign = false) => {
    if (!number) return '0'
    const formatted = new Intl.NumberFormat('id-ID').format(Math.abs(number))
    if (showSign && number !== 0) {
      return number > 0 ? `+${formatted}` : `-${formatted}`
    }
    return formatted
  }

  const getChangeClass = change => {
    if (change > 0) return 'text-green-600 font-medium'
    if (change < 0) return 'text-red-600 font-medium'
    return ''
  }

  onMounted(() => {
    fetchData()
  })
</script>

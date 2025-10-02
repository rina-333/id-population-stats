<script setup>
  import PopulationDashboard from './components/PopulationDashboard.vue'
</script>

<template>
  <div id="app" class="min-h-screen flex flex-col">
    <!-- Main Content -->
    <main class="flex-grow">
      <PopulationDashboard />
    </main>

    <!-- Gradient Separator -->
    <div class="h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500"></div>

    <!-- Footer -->
    <footer class="py-6 bg-white/60 backdrop-blur-lg rounded-t-2xl shadow-inner">
      <div
        class="max-w-5xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-3"
      >
        <p class="text-sm text-gray-700">
          © 2024 <span class="font-semibold text-blue-600">Indonesian Population Dashboard</span>
        </p>
        <p class="text-xs text-gray-500">
          Data resmi dari
          <a
            href="https://www.bps.go.id/"
            target="_blank"
            class="underline hover:text-blue-600 transition"
            >BPS</a
          >
        </p>
      </div>
    </footer>
  </div>
</template>

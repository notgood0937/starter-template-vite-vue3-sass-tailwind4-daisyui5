<template>
  <div
    class="min-h-screen bg-base-100 flex items-center justify-center px-4 py-12"
  >
    <div
      class="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center"
    >
      <!-- Left: Text & Form -->
      <div class="space-y-8">
        <div>
          <h1 class="text-5xl md:text-6xl font-bold leading-tight">
            Focus on protecting<br />
            <span class="block">data security</span>
            <span class="block">and digital privacy</span>
          </h1>
        </div>

        <p class="text-lg">
          Keep your network safe while maintaining fast surfing speed.
        </p>

        <div class="flex flex-col sm:flex-row gap-3 max-w-md">
          <button
            class="btn btn-primary text-black font-medium rounded-full px-8 border-0"
          >
            Get Started
          </button>
        </div>
      </div>
      <!-- 右侧内容 -->
      <!-- Right: Phone Mockup -->
      <div class="relative flex justify-center">
        <div class="relative w-full max-w-xs">
          <!-- Phone Frame -->
          <div class="mockup-phone">
            <div class="camera"></div>
            <div class="display">
              <div class="p-10 space-y-4">
                <!-- Header -->
                <div class="flex justify-between items-center">
                  <span class="text-sm text-gray-500">9:27</span>
                  <div class="flex space-x-1">
                    <div class="w-1 h-1 bg-gray-400 rounded-full"></div>
                    <div class="w-1 h-1 bg-gray-400 rounded-full"></div>
                    <div class="w-1 h-1 bg-gray-400 rounded-full"></div>
                  </div>
                </div>

                <!-- Security Score Card -->
                <div
                  class="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-2xl p-4 text-center border border-emerald-200"
                >
                  <div
                    class="radial-progress text-emerald-600"
                    style="--value: 100; --size: 4rem; --thickness: 0.5rem"
                  >
                    100%
                  </div>
                  <p class="text-sm font-semibold mt-2 text-gray-600">
                    Excellent Protection!
                  </p>
                  <p class="text-xs text-gray-600">
                    Your connection is encrypted and secure.
                  </p>
                </div>

                <!-- Security Features -->
                <div class="flex justify-around text-xs">
                  <div class="text-center">
                    <div class="bg-blue-100 text-blue-600 rounded-xl p-3 mb-1">
                      <svg
                        class="w-5 h-5 mx-auto"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          stroke-linecap="round"
                          stroke-linejoin="round"
                          stroke-width="2"
                          d="M9 12l2 2 4-4m5 4a9 9 0 11-18 0 9 9 0 0118 0z"
                        />
                      </svg>
                    </div>
                    <p class="text-white">Encrypted</p>
                  </div>
                  <div class="text-center">
                    <div
                      class="bg-purple-100 text-purple-600 rounded-xl p-3 mb-1"
                    >
                      <svg
                        class="w-5 h-5 mx-auto"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          stroke-linecap="round"
                          stroke-linejoin="round"
                          stroke-width="2"
                          d="M3 6l3 1m0 0l-3 1m3-1v10m6-9l3 1m0 0l-3 1m3-1v10m6-9l3 1m0 0l-3 1m3-1v10"
                        />
                      </svg>
                    </div>
                    <p class="text-white">No Logs</p>
                  </div>
                  <div class="text-center">
                    <div
                      class="bg-amber-100 text-amber-600 rounded-xl p-3 mb-1"
                    >
                      <svg
                        class="w-5 h-5 mx-auto"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          stroke-linecap="round"
                          stroke-linejoin="round"
                          stroke-width="2"
                          d="M13 10V3L4 14h7v7l9-11h-7z"
                        />
                      </svg>
                    </div>
                    <p class="text-white">Fast Speed</p>
                  </div>
                </div>

                <!-- Server Locations -->
                <div class="space-y-3">
                  <p class="font-semibold text-sm text-white">
                    Connect to secure servers worldwide
                  </p>
                  <div class="flex -space-x-2">
                    <div class="avatar">
                      <div class="w-10 rounded-full ring-2 ring-white">
                        <img src="https://flagcdn.com/w40/us.png" alt="USA" />
                      </div>
                    </div>
                    <div class="avatar">
                      <div class="w-10 rounded-full ring-2 ring-white">
                        <img src="https://flagcdn.com/w40/jp.png" alt="Japan" />
                      </div>
                    </div>
                    <div class="avatar">
                      <div class="w-10 rounded-full ring-2 ring-white">
                        <img
                          src="https://flagcdn.com/w40/de.png"
                          alt="Germany"
                        />
                      </div>
                    </div>
                  </div>
                  <div class="text-xs space-y-1 text-gray-600">
                    <p>
                      <strong>USA - New York</strong>
                      <span class="text-green-600 px-2">● 12ms</span>
                    </p>
                    <p>
                      <strong>Japan - Tokyo</strong>
                      <span class="text-green-600 px-2">● 48ms</span>
                    </p>
                    <p>
                      <strong>Germany - Frankfurt</strong>
                      <span class="text-green-600 px-2">● 22ms</span>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
// 无需逻辑
</script>

<style>
/* 自定义圆形进度条颜色 */
.radial-progress {
  --value: 75;
  --size: 4rem;
  --thickness: 0.5rem;
}
</style>

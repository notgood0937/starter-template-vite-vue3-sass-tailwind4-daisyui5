<script setup></script>

<template>
  <div
    className="hero bg-base-200 min-h-screen flex items-center justify-center px-4"
  >
    <div className="hero-content w-full flex flex-col items-center">
      <div className="text-center mb-6">
        <h1 className="text-5xl font-bold">Register</h1>
      </div>

      <div
        className="card bg-base-100 w-full max-w-full sm:max-w-md md:max-w-lg lg:max-w-xl xl:max-w-xl h-96 shadow-2xl"
      >
        <div className="card-body">
          <fieldset className="fieldset h-full flex flex-col justify-between">
            <label className="label">User Name</label>
            <input
              type="email"
              className="input w-full"
              placeholder="User Name"
            />

            <label className="label">Password</label>
            <input
              type="password"
              className="input w-full"
              placeholder="Password"
            />
            <label className="label">Password</label>
            <input
              type="password"
              className="input w-full"
              placeholder="Confirm your password"
            />
            <div
              className="flex flex-col w-full mt-4 rounded-xl overflow-hidden"
            >
              <button
                className="btn btn-neutral mt-4 rounded-xl text-lg sm:btn-sm md:btn-md lg:btn-lg"
              >
                Register
              </button>
            </div>
            <!-- 注册提示 -->
            <router-link
              :to="{ name: 'login' }"
              class="text-center text-sm py-2 link link-primary"
            >
              Already have an account? Sign In
            </router-link>
          </fieldset>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss"></style>

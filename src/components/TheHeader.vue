<script setup>
import { useRouter } from "vue-router";
import ThemeControllerMini from "@/components/ThemeControllerMini.vue";
import Breadcrumbs from "@/components/Breadcrumbs.vue";

const router = useRouter();
const title = "Template Preview";
</script>

<template>
  <div class="navbar bg-base-100 shadow-sm">
    <div class="flex-1 w-auto">
      <router-link :to="{ name: 'home' }" class="text-xl">{{
        title
      }}</router-link>
    </div>
    <div class="inline-flex flex-none gap-x-2">
      <router-link
        :to="{ name: 'downloadPage' }"
        class="btn btn-ghost"
        :class="{
          'btn-active': router.currentRoute.value.name === 'downloadPage',
        }"
        >Get App</router-link
      >

      <router-link
        :to="{ name: 'componentsPreview' }"
        class="btn btn-ghost"
        :class="{
          'btn-active': router.currentRoute.value.name === 'componentsPreview',
        }"
        >Substription</router-link
      >

      <ThemeControllerMini class="mx-2" />

      <!-- <button class="btn btn-ghost btn-circle">
				<svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
					<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
				</svg>
			</button> -->
      <div class="inline-flex gap-x-2">
        <div class="dropdown dropdown-end">
          <div tabindex="0" role="button" class="btn btn-ghost btn-circle">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              class="lucide lucide-circle-user-icon lucide-circle-user"
            >
              <circle cx="12" cy="12" r="10" />
              <circle cx="12" cy="10" r="3" />
              <path d="M7 20.662V19a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v1.662" />
            </svg>
          </div>
          <ul
            tabindex="0"
            class="menu menu-lg dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
          >
            <li>
              <router-link :to="{ name: 'login' }" class="text-xl"
                >Login in</router-link
              >
            </li>
            <li>
              <router-link :to="{ name: 'profile' }" class="text-xl"
                >Profile</router-link
              >
            </li>
            <li><a>About</a></li>
          </ul>
        </div>
      </div>
      <!-- <button class="btn btn-ghost btn-circle">
			</button> -->
    </div>
  </div>

  <!-- <Breadcrumbs/> -->
</template>

<style scoped lang="scss"></style>

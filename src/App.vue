<template>
  <ResponsiveNav v-bind:hideNav="hideNav">

    <router-link to="/programcard/">
      {{ uiLabels.toCards }}
      </router-link>

    <router-link to ="/lobby/">
      {{ uiLabels.toChatWindow }}
    </router-link>

    <router-link to = "/programs/">
      {{ uiLabels.toProgramOverview }}
    </router-link>

    <router-link to="/adminChat/">
      {{ uiLabels.adminView }}
    </router-link>
  </ResponsiveNav>

  <header class="uu-header">
  <router-link to="/" class="logo">
    <img src="/img/uu_logo.jpg" alt="UU" />
  </router-link>

  <button v-on:click="switchLanguage" class="languageButton">
      {{ uiLabels.changeLanguage }}
    </button>
  </header>

  <RouterView />
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { RouterView, RouterLink } from 'vue-router'
import ResponsiveNav from '@/components/ResponsiveNav.vue'
import io from 'socket.io-client'

const socket = io('localhost:3000')

const uiLabels = ref({})
const lang = ref(localStorage.getItem('lang') || 'en')
const hideNav = ref(true)

onMounted(() => {
  socket.on('uiLabels', (labels) => {
    uiLabels.value = labels
  })
  socket.emit('getUILabels', lang.value)
})

function switchLanguage() {
  lang.value = lang.value === 'en' ? 'sv' : 'en'
  localStorage.setItem('lang', lang.value)
  socket.emit('getUILabels', lang.value)

  window.dispatchEvent(new CustomEvent('language-changed', { detail: lang.value }))
}
</script>

<style scoped>
  header {
    background-color: white;
    width: 100%;
    display: grid;
    grid-template-columns: 2em auto;

  }

  header.uu-header {
  background-color: white;
  width: 100%;
  box-sizing: border-box;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 2.5rem;
  border-bottom: 1px solid #dcdcdc;
}
  .logo {
    letter-spacing: 0.25em;
    font-size: 4rem;
    color: white;
  }
  .logo img {
    height:6rem;
    vertical-align: bottom;
    margin-right: 0.5rem; 
  }

  .languageButton {
    width: 8rem;
    height: 3rem;
    display: flex;
    align-self: flex-end;
    align-items: center;
    justify-content: center;
    margin: 0 2rem 2rem 0;
  }

  @media screen and (max-width:50em) {
  .logo {
    font-size: 5vw;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  }
</style>

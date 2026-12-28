<template>
  <div class="nav-spacer">
    <ResponsiveNav v-bind:hideNav="hideNav" @click="hideNav = true">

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
  </div>

  <header class="uu-header">
  <router-link to="/" class="logo" @click="hideNav = true">
    <picture>
      <source srcset="https://www.uu.se/images/18.69a368361a0865e439a2d6da/1789461141019/uu-logo-white.svg" media="(prefers-color-scheme: dark)"/>
      <img src="https://www.uu.se/images/18.17dda5f1791cdbd287d9b55/1622452923523/uu-logo-red.svg" alt="UU" />
    </picture>
  </router-link>

  <div class="header-action">
    <button v-on:click="switchLanguage" class="languageButton">
      <img src="/img/globe.svg" :alt="uiLabels.changeLanguage" :title="uiLabels.ChangeLanguage" class="globe-icon"/>
      <span class="languagetext">{{ uiLabels.changeLanguage }} </span>  
    </button>

    <button class="menuButton" @click="hideNav = !hideNav">
    ☰ 
    </button>
  </div>


  </header>

  <RouterView />
</template>

<script setup>
import { ref, watch, onMounted, onBeforeUnmount } from 'vue'
import { RouterView, RouterLink } from 'vue-router'
import ResponsiveNav from '@/components/ResponsiveNav.vue'
import io from 'socket.io-client'
import { uiLabels, lang, switchLanguage } from '@/language.js'

const socket = io('localhost:3000')

const hideNav = ref(true)
const desktopMediaQuery = window.matchMedia('(min-width: 50em)')

watch(hideNav, (isHidden) => {
  if (!isHidden) {
    document.body.style.overflow = 'hidden'
    document.documentElement.style.overflow = 'hidden'
  } else {
    document.body.style.overflow = ''
    document.documentElement.style.overflow = ''
  }
})

function handleScreenChange(e) {
  if (e.matches) {
    hideNav.value = true
  }
}

onMounted(() => {
  socket.on('uiLabels', (labels) => {
    uiLabels.value = labels
  })
  socket.emit('getUILabels', lang.value)

  desktopMediaQuery.addEventListener('change', handleScreenChange)
})

onBeforeUnmount(() => {
  desktopMediaQuery.removeEventListener('change', handleScreenChange)
  document.body.style.overflow = ''
  document.documentElement.style.overflow = ''
})
</script>

<style scoped>

.uu-header {
  background-color: var(--uu-white);
  width: 100%;
  box-sizing: border-box;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 2.5rem;
  border-bottom: 1px solid var(--uu-light-gray);
}

  .logo img {
    height:6rem;
    vertical-align: bottom;
    margin-right: 0.5rem; 
    margin-top: 0.5rem;
    margin-bottom: 0.5rem;
  }

  .languageButton {
    background: transparent;
    color: var(--uu-black);
    width: auto;
    height: 3rem;
    padding: 0 0.75rem;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 0.5rem;
    border-radius: 6px;
    border: none;
    transition: 0.15s;

  }

  .languageButton:hover{
  background-color:var(--uu-black);
  color: var(--uu-white);
  }

  .languagetext {
    font-family: var(--uu-font);
    font-size: 1rem;
    white-space: nowrap;
  }

  .globe-icon {
    width: 2.2rem;
    height: 2.2rem;
    object-fit: contain;
    filter: invert(1);
    transition: filter 0.15s ease;
  }

  .languageButton:hover .globe-icon {
  filter: invert(0); 
}

@media (prefers-color-scheme: dark) {
  
  .globe-icon {
    filter: invert(0); 
  }

  .languageButton:hover .globe-icon {
    filter: invert(1); 
  }
}

  .header-action {
    display: flex;
    align-items: center;
    gap: 1rem;
  }

  .menuButton {
    display: none;
    background: transparent;
    font-size: 2.2rem;
    height: 3rem;
    width: 3rem;
    padding: 0 1rem;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    border-radius: 10%;
    border: none;
    transition: 0.15s;
    color: var(--uu-black);
  }

  .menuButton:hover {
    background-color: var(--uu-black);;
    color: var(--uu-white);
  }

  .nav-spacer {
  height: 2em;
  transition: height 0.15s ease-in-out;
}

  @media screen and (max-width:50em) {
  
    .languagetext {
      display: none;
    }

    .languageButton {
      width: 3rem;
      padding: 0;
    }

    .logo {
    font-size: 5vw;
    display: flex;
    align-items: center;
    justify-content: center;
    }

    .menuButton {
     display: flex;
    }

    .nav-spacer {
      height: 0; 
    }
  }
</style>

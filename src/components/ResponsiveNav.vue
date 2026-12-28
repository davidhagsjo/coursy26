<template>
  <nav v-bind:class="{'hide': hideNav}">
    <slot>
    </slot>
  </nav>
</template>

<script>

export default {
  name: 'ResponsiveNav',
  props: {
      hideNav: Boolean
  }
}
</script>
<style scoped>
  nav {
    background-color: var(--uu-nav-bar);
    width: 100%;
    position: sticky;
    left: 0;
    height: 2em;
    display: flex;
  }

  nav ::v-slotted(a:first-child) {
    margin-left: 2rem;
  }

  nav ::v-slotted(a) {
    color: var(--uu-nav-text);
    font-size: 0.8rem;
    letter-spacing: 0.1em;
    font-weight: bold;
    text-decoration: none;
    display: grid;
    align-items: center;
    justify-content: center;
    height: auto;
    padding: 0 1.2rem;
  }

  nav ::v-slotted(a.router-link-active) {
  background-color: var(--uu-white);
  color: var(--uu-dark-gray);            
}

  nav ::v-slotted(a:hover) {
    text-decoration: underline;
  }

@media screen and (max-width:50em) {
  nav {
    border-top: 0.5px solid var(--uu-light-gray);
    background-color: var(--uu-white);
    position: absolute;
    height: calc(100dvh - 7rem);
    top: 7rem;
    left: 0;
    width:100%;
    flex-direction: column;
    gap: 2rem;
    max-height: 100dvh;
    transition: max-height 0.25s ease-in-out;
    overflow: hidden;
    z-index: 1000;
    box-shadow: 0 8px 16px rgba(0, 0, 0, 0.2);
  }
  nav ::v-slotted(a) {
    color: var(--uu-dark-gray);
    justify-content: left;
    padding-left: 1em;
  }

  nav ::v-slotted(a:first-child) {
    padding-top: 1.5rem;
    margin-left: 0;
  }

  nav ::v-slotted(a:hover) {
    text-decoration: underline;
    color: var(--uu-light-gray);
  }

   nav ::v-slotted(a.router-link-active) {
  background-color: transparent;           
}

  .hide {
    max-height: 0;
    pointer-events: none; 
  }
}
</style>

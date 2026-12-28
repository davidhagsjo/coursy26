<template>

 <section class="grid-section">
    <div class="uu-container uu-container--wide">

      <div class="start-grid"> 
        <router-link to="/programs/" class="uu-card uu-card--link">
        <img src="/img/uu_unihuset.jpg" alt="Uppsala University"/>
        <div class="uu-card-body">
          <h3>{{ uiLabels.toProgramOverview }}</h3>
          <p>{{ uiLabels.ProgramOverviewDescription }}</p>
        </div>
        <span class="uu-arrow-btn">→</span>
        </router-link>

        <router-link to="/lobby/" class="uu-card uu-card--link">
        <img src="/img/uu_joel.jpg" alt="Chat"/>
        <div class="uu-card-body">
          <h3>{{uiLabels.ChatWithStudent}}</h3>
          <p>{{ uiLabels.LobbySubHeader }}</p>
        </div>
        <span class="uu-arrow-btn">→</span>
        </router-link>

        <router-link to="/programcard/" class="uu-card uu-card--link">
        <img src="/img/uu_admin.jpeg" alt="Compare educations"/>
        <div class="uu-card-body">
          <h3>{{uiLabels.toCards}}</h3>
          <p>{{ uiLabels.toCardsDescription }}</p>
          </div>
          <span class="uu-arrow-btn">→</span>
        </router-link>

      </div>
    </div>
  </section>

</template>

<script>
import io from 'socket.io-client';
const socket = io("localhost:3000");
import { uiLabels, lang } from '@/language.js';

export default {
  name: 'StartView',
  data: function () {
    return {
      uiLabels,
      lang,
    }
  }
}
</script>
<style scoped>

.grid-section {
  padding: 3rem 2rem 4rem;
  min-height: calc(100vh - 9rem);
  font-family: var(--uu-font);
  background:
    linear-gradient(var(--uu-bg-overlay), var(--uu-bg-overlay)),
    url("/img/domkyrkan.jpg") top center / cover no-repeat;

  display: flex;
  align-items: center;
}

.start-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.5rem;
}

@media screen and (max-width: 50em) {
  .grid-section {
    padding: 2rem 1rem; 
  }

  .start-grid {
    grid-template-columns: 1fr; 
  }

}
</style>

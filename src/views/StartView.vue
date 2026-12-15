<template>
  <section class="grid-section">
    <div class="grid-container">

      <h1>{{ uiLabels["sales-pitch"] }}</h1>

      <div class="start-grid"> 
        <router-link to="/programs/" class="uu-card">
        <img src="/img/uu_unihuset.jpg" alt="Uppsala University"/>
        <div class="start-card-body">
          <h3>{{ uiLabels.toProgramOverview }}</h3>
          <p>{{ uiLabels.ProgramOverviewDescription }}</p>
        </div>
        <span class="arrow-btn">→</span>
        </router-link>

        <router-link to="/lobby/" class="uu-card">
        <img src="/img/uu_student.webp" alt="Chat"/>
        <div class="start-card-body">
          <h3>{{uiLabels.ChatWithStudent}}</h3>
          <p>{{ uiLabels.LobbySubHeader }}</p>
        </div>
        <span class="arrow-btn">→</span>
        </router-link>

        <router-link to="/adminChat/" class="uu-card">
        <img src="/img/uu_admin.jpeg" alt="Admin"/>
        <div class="start-card-body">
          <h3>{{uiLabels.adminView}}</h3>
          <p>{{ uiLabels.adminViewDescription }}</p>
          </div>
          <span class="arrow-btn">→</span>
        </router-link>

      </div>
    </div>
  </section>

</template>

<script>
import io from 'socket.io-client';
const socket = io("localhost:3000");

export default {
  name: 'StartView',
  data: function () {
    return {
      uiLabels: {},
      lang: localStorage.getItem( "lang") || "en",
    }
  },
  created: function () {
    socket.on( "uiLabels", labels => this.uiLabels = labels );
    socket.emit( "getUILabels", this.lang );

    this.onLanguageChanged = (event) => {
      this.lang = event.detail;
      socket.emit("getUILabels", this.lang);
    };
    window.addEventListener("language-changed", this.onLanguageChanged);
  },
  beforeUnmount: function () {
    window.removeEventListener("language-changed", this.onLanguageChanged);
  },
  }
</script>
<style scoped>

  .grid-section {
  background-color: #f3f3f3;
  padding: 3rem 2rem;
  font-family: "Gill Sans", "Lato", sans-serif;
}

.grid-container {
  max-width: 1150px;
  margin: 0 auto;
}

.start-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.5rem;
}

.uu-card {
  background: #ffffff;
  text-decoration: none;
  color: #1a1a1a;
  display: flex;
  flex-direction: column;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.06);
}

.uu-card img {
  width: 100%;
  height: 180px;
  object-fit: cover;
  transition: 0.4s;
}

.start-card-body {
  padding: 1.5rem 1.5rem 0.5rem 1.5rem;
  flex: 1;
}

.arrow-btn {
  margin: 0 1.5rem 1.5rem 0;
  align-self: flex-end;
  width: 2.2rem;
  height: 2.2rem;
  border-radius: 50%;
  border: 1px solid #cccccc;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #333333;
  transition: 0.4s;
}

.uu-card:hover {
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.14);
}

.uu-card:hover .arrow-btn {
  background-color: #990000;
  border-color: #990000;
  color: #ffffff;
}

@media screen and (max-width: 50em) {
  .grid-section {
    padding: 2rem 1rem; 
  }

  .start-grid {
    grid-template-columns: 1fr; 
  }

  .uu-card img {
    height: auto;
  }
}
</style>

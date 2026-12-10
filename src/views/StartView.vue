<template>
  
  <ResponsiveNav v-bind:hideNav="hideNav">
    <button v-on:click="switchLanguage">
      {{ uiLabels.changeLanguage }}
    </button>
    <router-link to="/adminChat/">
      {{ uiLabels.adminView }}
    </router-link>

    <router-link to="/programcard/">
      {{ uiLabels.toCards }}
      </router-link>

    <router-link to ="/lobby/">
      {{ uiLabels.toChatWindow }}
    </router-link>

    <router-link to = "/programs/">
      {{ uiLabels.toProgramOverview }}
    </router-link>
  </ResponsiveNav>

  <header class="uu-header">
  <router-link to="/" class="logo">
    <img src="/img/uu_logo.jpg" alt="UU" />
  </router-link>
  </header>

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
import ResponsiveNav from '@/components/ResponsiveNav.vue';
import io from 'socket.io-client';
const socket = io("localhost:3000");

export default {
  name: 'StartView',
  components: {
    ResponsiveNav
  },
  data: function () {
    return {
      uiLabels: {},
      newPollId: "",
      lang: localStorage.getItem( "lang") || "en",
      hideNav: true
    }
  },
  created: function () {
    socket.on( "uiLabels", labels => this.uiLabels = labels );
    socket.emit( "getUILabels", this.lang );
  },
  methods: {
    switchLanguage: function() {
      if (this.lang === "en") {
        this.lang = "sv"
      }
      else {
        this.lang = "en"
      }
      localStorage.setItem( "lang", this.lang );
      socket.emit( "getUILabels", this.lang );
    },
    toggleNav: function () {
      this.hideNav = ! this.hideNav;
    }
  }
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
  padding: 0 0 0 2.5rem; 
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
  .hamburger {
    color:white;
    width:1em;
    display: flex;
    align-items: center;
    justify-content: left;
    padding:0.5rem;
    top:0;
    left:0;
    height: 2rem;
    cursor: pointer;
    font-size: 1.5rem;
  }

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

@media screen and (max-width:50em) {
  .logo {
    font-size: 5vw;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  .hamburger::before {
    content: "☰";
  }
  .close::before {
    content: "✕";
  }
  .hide {
    left:-12em;
  }
}
</style>

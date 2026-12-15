<template>
  <div>
    <h1>{{ uiLabels.LobbyHeader }}</h1>
    <p>{{ uiLabels.LobbySubHeader }}</p>
  </div>
  <div>
    <div v-if="!joined">
      <div class="dropdown">
      <label> {{ uiLabels.ChooseProgram }}: </label>
        <button type="button" class="dropdown-btn" v-on:click ="dropdownOpen = !dropdownOpen">
          {{ pollId || "Välj student eller SYV" }}
        </button>
      <ul v-if="dropdownOpen" class="dropdown-menu">
        <li v-for="expert in experts" v-bind:key="expert.id" v-on:click="selectExpert(expert)">
          <span class="status-dot" v-bind:class="expert.online ? 'online' : 'offline'"></span>
          {{ expert.name }}
        </li>
      </ul>
    </div>
      <label>
        Ditt namn:
        <input type="text" v-model="userName" v-on:keyup.enter="participateInPoll" placeholder="Namn">
      </label>

      <button v-on:click="participateInPoll">
        {{ uiLabels.participateInPoll }}
      </button>
    </div>

    <div v-if="joined">
      <div v-if="chatState === 'queued'">
        <h2>Du står i kö till {{ pollId }}</h2>
        <p>din köplats: <strong>{{ queuePosition }}</strong>. Chatten öppnas automatiskt när det är din tur!</p>
      </div>
      <div v-else-if="chatState === 'active'">
      <h2>Chatt med {{ this.pollId }}</h2>
      <div v-for="(msg, index) in messages" v-bind:key="index">
        <strong>{{ msg.sender }}:</strong> {{ msg.message }}
      </div>
      <input type="text" v-model="newMessage" v-on:keyup.enter="sendMessage" placeholder="Skriv ett meddelande">
      <button v-on:click="sendMessage">
        {{ uiLabels.sendMessage }}
      </button>
      </div>
      <div v-else-if="chatState === 'ended'">
        <h2>Chatten har avslutats av {{ pollId }}.</h2>
        <p>Tack för att du chattade med oss!</p>
      </div>
  </div>
  </div> 

</template>

<script>
import io from 'socket.io-client';
import router from '../router';
import expertsData from '../../server/data/experts.json';
const socket = io("localhost:3000");

export default {
  name: 'LobbyView',
  data: function () {
    return {
      userName: "",
      pollId: "",
      uiLabels: {},
      joined: false,
      lang: localStorage.getItem("lang") || "en",
      messages: [],
      newMessage: "",
      dropdownOpen: false,
      experts: expertsData.map (expert => ({ ...expert, online: false })),
      roomId: "",
      chatState: "",
      queuePosition: 0,
    }
  },
  created: function () {
    socket.on( "uiLabels", labels => this.uiLabels = labels );
    socket.on( "participantsUpdate", p => this.participants = p );
    socket.emit( "getUILabels", this.lang );
    socket.on("chatMessage", msg => {this.messages.push(msg);});
    socket.on("onlineExpertsUpdate", onlineExperts => {
      this.experts.forEach(expert => {
        expert.online = Boolean(onlineExperts[expert.id]);
      })
    })
    socket.emit("getExpertStatus");
    socket.on("chatStatus", statusObj => {
      this.roomId = statusObj.roomId;
      this.chatState = statusObj.status;
      this.queuePosition = statusObj.position || 0;
    });
    socket.on("chatEnded", () => {
      this.chatState = "ended";
    })
    this.onLanguageChanged = (event) => {
      this.lang = event.detail;
      socket.emit("getUILabels", this.lang);
    };
    window.addEventListener("language-changed", this.onLanguageChanged);
  },
  beforeUnmount: function () {
    window.removeEventListener("language-changed", this.onLanguageChanged);
  },
  methods: {
    participateInPoll: function () {
      if (!this.userName || !this.pollId) {
        alert("Ange namn och välj programkod");
        return;
      }
      const selectedExpert = this.experts.find(expert => expert.id === this.pollId);
      if (!selectedExpert || !selectedExpert.online) {
        alert("Den valda experten är inte online, välj en som är online (grön prick)!");
        return;
      }
      socket.emit("requestChat", {
        expertID: this.pollId,
        visitorName: this.userName
      });
      this.joined = true;
    },
    sendMessage: function() {
            if (!this.newMessage.trim()) {
        return; // Don't send empty messages
      }
      socket.emit("sendChatMessage", {
        roomId: this.roomId,
        sender: this.userName,
        message: this.newMessage
      });
      this.newMessage = "";
    },
    selectExpert: function(expert) {
      this.pollId = expert.id;
      this.dropdownOpen = false;
    }
  }
}
</script>

<style scoped>
.dropdown {
position: relative;
width: 320px;
margin: 0 auto 1rem auto;
}

.dropdown-btn {
width: 100%;
padding: 0.5rem;
text-align: left;
cursor: pointer;
}

.dropdown-menu {
list-style: none;
margin: 0;
padding: 0;
border: 1px solid #ccc;
background: white;
position: absolute;
width: 100%;
}

.dropdown-menu li {
padding: 0.5rem;
cursor: pointer;
display: flex;
align-items: center;
gap: 0.5rem;
}

.status-dot {
width: 10px;
height: 10px;
border-radius: 50%;
display: inline-block;
}

.online {
background-color: green;
}
.offline {
background-color: gray;
}


</style>

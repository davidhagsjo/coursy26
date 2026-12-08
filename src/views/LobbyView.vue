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
      <h2>Chatt med {{ this.pollId }}</h2>
      <div v-for="(msg, index) in messages" v-bind:key="index">
        <strong>{{ msg.sender }}:</strong> {{ msg.message }}
      </div>
      <input type="text" v-model="newMessage" v-on:keyup.enter="sendMessage" placeholder="Skriv ett meddelande">
      <button v-on:click="sendMessage">
        {{ uiLabels.sendMessage }}
      </button>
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
      experts: expertsData.map (expert => ({ ...expert, online: false }))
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
  },
  methods: {
    participateInPoll: function () {
      if (!this.userName || !this.pollId) {
        alert("Ange namn och välj programkod");
        return;
      }
      socket.emit("joinPoll", this.pollId);
      socket.emit( "participateInPoll", {pollId: this.pollId, name: this.userName} )
      this.joined = true;
    },
    sendMessage: function() {
            if (!this.newMessage.trim()) {
        return; // Don't send empty messages
      }
      socket.emit("sendChatMessage", {
        roomId: this.pollId,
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

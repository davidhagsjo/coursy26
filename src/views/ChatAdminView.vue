<template>

  <div v-if="!isAuthenticated">
    <h1>Admin Login</h1>
    <label>
      Admin password:
      <input type="password" v-model="passwordInput" v-on:keyup.enter="checkPassword" placeholder="Password">
    </label>
    <button v-on:click="checkPassword">
      Login
    </button>
    <div v-if="loginError" style="color: red;">Incorrect password. Please try again.</div>
  </div>
  <div v-if="isAuthenticated">
      <div>
    <h1>Admin view</h1>
  </div>
  <div v-if="!activeChat">
    <div class="dropdown">
      <label> {{ uiLabels.ChooseProgram }}: </label>
        <button type="button" class="dropdown-btn" v-on:click ="dropdownOpen = !dropdownOpen">
          {{ pollId || "Välj program eller SYV" }}
        </button>
      <ul v-if="dropdownOpen" class="dropdown-menu">
        <li v-for="expert in experts" v-bind:key="expert.id" v-on:click="selectExpert(expert)">
          {{ expert.name }}
        </li>
      </ul>
    </div>

    <div style="margin-bottom: 1rem;">
      <div>
        <label>
          Ditt namn:
          <input type="text" v-model="expertName" placeholder="Namn">
        </label>
      </div>
    </div>
    <div v-if="pollId != 'SYV'" style="margin-top: 0.5 rem">
      <div>
        <label>
          Årskurs (valfritt):
          <input type="text" v-model="studyYear" placeholder="t.ex 2">
        </label>
      </div>

    </div>
    <button v-on:click="createPoll">
      {{ uiLabels.startChat }}
    </button>
    </div>
    <div v-if="activeChat">
      <h2>Nu inloggad som {{ expertSignature }}</h2>
      <button v-on:click="expertOffline">
        {{ uiLabels.disconnect }}
      </button>
    
    <div>
      <h3>Chattmeddelanden</h3>
      <div v-for="(msg, index) in messages" v-bind:key="index">
        <strong>{{ msg.sender }}:</strong> {{ msg.message }}
      </div>
      <input type="text" v-model="newMessage" v-on:keyup.enter="sendMessage" placeholder="Skriv ett meddelande">
      <button v-on:click="sendMessage">
        {{ uiLabels.sendMessage }}
      </button>
    </div>
  </div>
</div>
</template>

<script>
import io from 'socket.io-client';
const socket = io("localhost:3000");
import expertsData from '../../server/data/experts.json';

export default {
  name: 'CreateView',
  data: function () {
    return {
      lang: localStorage.getItem("lang") || "en",
      pollId: "",
      uiLabels: {},
      messages: [],
      newMessage: "",
      isAuthenticated: false,
      passwordInput: "",
      loginError: false,
      activeChat: false,
      dropdownOpen: false,
      experts: expertsData,
      expertName: "",
      studyYear: "",
      expertSignature: ""
    }
  },
  created: function () {
    socket.on( "uiLabels", labels => this.uiLabels = labels );
    socket.emit( "getUILabels", this.lang );
    socket.on("chatMessage", msg => {this.messages.push(msg);});
  },
  methods: {
    createPoll: function () {
      if (!this.pollId) {
        alert("Välj ett program innan du startar chatten.");
        return;
      }
      const name = this.expertName.trim() || "Expert";
      if (this.pollId === 'SYV') {
        this.expertSignature = name + " (Studievägledare)";
      }
      else if (this.studyYear.trim() !== "") {
        this.expertSignature = name + " (Årskurs " + this.studyYear.trim() + ")";
      } else {
        this.expertSignature = name + "(Student, )" + this.pollId + ")";
      }
      socket.emit("createPoll", {pollId: this.pollId, lang: this.lang })
      socket.emit("joinPoll", this.pollId);
      this.activeChat = true;
    },
    sendMessage: function() {
      if (!this.newMessage.trim()) {
        return; // Don't send empty messages
      }
      socket.emit("sendChatMessage", {
        roomId: this.pollId,
        sender: this.expertSignature,
        message: this.newMessage
      });
      this.newMessage = "";
    },

    selectExpert: function(expert) {
      this.pollId = expert.id;
      this.dropdownOpen = false;
    },

    expertOffline: function() {
      socket.emit('expertOffline', this.pollId);
      this.activeChat = false;
    },

    checkPassword: function() {
      if (this.passwordInput === "admin123") {
        this.isAuthenticated = true;
        this.loginError = false;
      } else {
        this.loginError = true;
        alert("Fel lösenord. Försök igen.");
        return;
      }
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
</style>

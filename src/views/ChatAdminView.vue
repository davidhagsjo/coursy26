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
      <p><strong>I kö just nu:</strong> {{ waitingQueue.length }} st</p>
    <div v-if="activeRooms.length > 0" style="margin: 1rem 0">
      <button
        v-for="room in activeRooms" v-bind:key="room.roomId" v-on:click="selectedRoomId = room.roomId">
        Chatt med {{ room.visitorName }}
      </button>
    </div>

    <div v-if="selectedRoomId">
      <h3>Chattar med {{ activeRooms.find(r => r.roomId === selectedRoomId)?.visitorName }}
        <button v-on:click="closeChat(selectedRoomId)">Stäng chatt</button>
      </h3>
      <div v-for="(msg, index) in messagesByRoom[selectedRoomId]" v-bind:key="index">
        <strong>{{ msg.sender }}:</strong> {{ msg.message }}
      </div>
      <input type="text" v-model="newMessage" v-on:keyup.enter="sendMessage" placeholder="Skriv ett meddelande">
      <button v-on:click="sendMessage">
        {{ uiLabels.sendMessage }}
      </button>
    </div>

    <div v-else>
      <p>Inga aktiva chattar just nu. Väntar på studenter...</p>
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
      expertSignature: "",
      activeRooms: [],
      waitingQueue: [],
      selectedRoomId: "",
      messagesByRoom: {},
      newMessage: "",


    }
  },
  created: function () {
    socket.on( "uiLabels", labels => this.uiLabels = labels );
    socket.emit( "getUILabels", this.lang );

    socket.on("expertRoomsUpdate", list => {
      this.activeRooms = list.slice(0,2);
      this.waitingQueue = list.slice(2);
      this.activeRooms.forEach(room => {
        socket.emit("joinPrivateRoom", room.roomId);
        if (!this.messagesByRoom[room.roomId]) {
          this.messagesByRoom[room.roomId] = [];
        }
      });
      if (!this.activeRooms.some(r => r.roomId === this.selectedRoomId)) {
        this.selectedRoomId = this.activeRooms.length > 0 ? this.activeRooms[0].roomId : "";
      }
    });

    socket.on("chatMessage", msg => {
      if (!this.messagesByRoom[msg.roomId]) {
        this.messagesByRoom[msg.roomId] = [];
      }
      this.messagesByRoom[msg.roomId].push(msg);
    });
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
        roomId: this.selectedRoomId,
        sender: this.expertSignature,
        message: this.newMessage
      });
      this.newMessage = "";
    },

    closeChat: function(roomId) {
      socket.emit("closeChat", {
        expertID: this.pollId,
        roomId: roomId
      });
      delete this.messagesByRoom[roomId];
    },

    selectExpert: function(expert) {
      this.pollId = expert.id;
      this.dropdownOpen = false;
    },

    expertOffline: function() {
      socket.emit('expertOffline', this.pollId);
      this.activeChat = false;
      this.activeRooms = [];
      this.waitingQueue = [];
      this.selectedRoomId = "";
      this.messagesByRoom = {}; 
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

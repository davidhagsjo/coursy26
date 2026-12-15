<template>
  <div class="uu-page">
    <div class="uu-container">
      <div v-if="!isAuthenticated" class="uu-card">
        <h1>Admin Login</h1>
        <div class="uu-form-group">
          <label class="uu-label">
            Admin password:
            <input
              type="password"
              class="uu-input"
              v-model="passwordInput"
              v-on:keyup.enter="checkPassword"
              placeholder="Password"
            >
          </label>
        </div>
        <button class="uu-btn" v-on:click="checkPassword">
          Login
        </button>
        <div v-if="loginError" class="uu-error">
          Incorrect password. Please try again.
        </div>
      </div>

      <div v-if="isAuthenticated">
        <div v-if="!activeChat" class="uu-card">
          <h1>Admin view</h1>

          <div class="uu-form-group">
            <label class="uu-label">{{ uiLabels.ChooseProgram }}:</label>
            <div class="uu-dropdown">
              <button type="button" class="uu-dropdown-button" v-on:click="dropdownOpen = !dropdownOpen">
                <span>{{ pollId || "Välj program eller SYV" }}</span>
                <span>▾</span>
              </button>
              <ul v-if="dropdownOpen" class="uu-dropdown-menu">
                <li v-for="expert in experts" v-bind:key="expert.id" v-on:click="selectExpert(expert)">
                  {{ expert.name }}
                </li>
              </ul>
            </div>
          </div>

          <div class="uu-form-group">
            <label class="uu-label">
              Ditt namn:
              <input type="text" class="uu-input" v-model="expertName" placeholder="Namn">
            </label>
          </div>

          <div v-if="pollId != 'SYV'" class="uu-form-group">
            <label class="uu-label">
              Årskurs (valfritt):
              <input type="text" class="uu-input" v-model="studyYear" placeholder="t.ex 2">
            </label>
          </div>

          <button class="uu-btn" v-on:click="createPoll">
            {{ uiLabels.startChat }}
          </button>
        </div>

        <div v-if="activeChat" class="uu-card">
          <div class="uu-admin-topbar">
            <div>
              <span class="uu-online-badge">Online</span>
              <h2>Nu inloggad som {{ expertSignature }}</h2>
            </div>
            <button class="uu-btn" v-on:click="expertOffline">
              {{ uiLabels.disconnect }}
            </button>
          </div>

          <div class="uu-queue-info">
            <span><strong>Aktiva chattar:</strong> {{ activeRooms.length }} / 2</span>
            <span><strong>I kö just nu:</strong> {{ waitingQueue.length }} st</span>
          </div>

          <div v-if="activeRooms.length > 0" class="uu-tabs">
            <button
              v-for="room in activeRooms"
              v-bind:key="room.roomId"
              v-on:click="selectedRoomId = room.roomId"
              class="uu-tab-btn"
              v-bind:class="{ 'uu-tab-active': selectedRoomId === room.roomId }"
            >
              Chatt med {{ room.visitorName }}
            </button>
          </div>

          <div v-if="selectedRoomId">
            <div class="uu-chat-header">
              <h3>Chattar med {{ activeRooms.find(r => r.roomId === selectedRoomId)?.visitorName }}</h3>
              <button class="uu-btn" v-on:click="closeChat(selectedRoomId)">Stäng chatt</button>
            </div>

            <div class="uu-chat-box">
              <div
                v-for="(msg, index) in messagesByRoom[selectedRoomId]"
                v-bind:key="index"
                class="uu-msg"
                v-bind:class="msg.sender === expertSignature ? 'uu-msg-own' : 'uu-msg-other'"
              >
                <span class="uu-msg-sender">{{ msg.sender }}</span>
                <span>{{ msg.message }}</span>
              </div>
            </div>

            <div class="uu-chat-input-row">
              <input
                type="text"
                class="uu-input"
                v-model="newMessage"
                v-on:keyup.enter="sendMessage"
                placeholder="Skriv ett meddelande"
              >
              <button class="uu-btn" v-on:click="sendMessage">
                {{ uiLabels.sendMessage }}
              </button>
            </div>
          </div>

          <div v-else class="uu-banner">
            <p>Inga aktiva chattar just nu. Väntar på studenter...</p>
          </div>
        </div>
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

<style src="../assets/UU-theme.css">

</style>

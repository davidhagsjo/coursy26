<template>
  <div class="uu-page uu-bg-wrapper">
    <div
      class="uu-bg-image">
    </div>
    <div class="uu-container uu-bg-content">
      <div v-if="!joined" class="uu-card">
      <h1>{{ uiLabels.LobbyHeader }}</h1>
      <p class="uu-lead">{{ uiLabels.LobbySubHeader }}</p>
      <div class="uu-form-group">
      <label class="uu-label"> {{ uiLabels.ChooseProgram }}: </label>
        <div class="uu-dropdown">
        <button type="button" class="uu-dropdown-button" v-on:click ="dropdownOpen = !dropdownOpen">
          <span>{{ pollId || "Välj student eller SYV" }}</span>
          <span>▾</span>
        </button>
      <ul v-if="dropdownOpen" class="uu-dropdown-menu">
        <li v-for="expert in experts" v-bind:key="expert.id" v-on:click="selectExpert(expert)" v-bind:class="{ 'uu-offline-item':!expert.online }">
          <span class="uu-status-dot" v-bind:class="expert.online ? 'uu-online' : 'uu-offline'"></span>
          <span>{{ expert.name }}</span>
          <span v-if="!expert.online" class="uu-offline-tag">(Offline)</span>
        </li>
      </ul>
    </div>
  </div>
    <div class="uu-form-group">
      <label class="uu-label">
        {{ uiLabels.yourName }}
        <input type="text" class="uu-input" v-model="userName" v-on:keyup.enter="participateInPoll" placeholder="Namn">
      </label>
    </div>
      <button class="uu-btn" v-on:click="participateInPoll">
        {{ uiLabels.startChat }}
      </button>
    </div>

    <div v-if="joined">
      <div v-if="chatState === 'queued'" class="uu-banner">
        <h2>Du står i kö till {{ pollId }}</h2>
        <p>din köplats: <strong>{{ queuePosition }}</strong>. Chatten öppnas automatiskt när det är din tur!</p>
      </div>
    <div v-else-if="chatState === 'active'" class="uu-card">
      <div class="uu-chat-header">
        <h2>Chatt med {{ this.pollId }}</h2>
      </div>
      <div v-if="experts.find(e => e.id === pollId && !e.online)" class="uu-banner" style="margin-bottom: 1rem; text-align: left;">
    <strong>Experten är offline just nu</strong>
    <p style="margin: 0.25rem 0 0;">Skriv gärna din fråga nedan och lämna fliken öppen – så fort någon loggar in ser de din chatt och svarar!</p>
  </div>

  <div class="uu-chat-box">
    <div v-for="(msg, index) in messages" v-bind:key="index" class="uu-msg"
    v-bind:class="msg.sender === userName ? 'uu-msg-own' : 'uu-msg-other'">
    <span class="uu-msg-sender">{{ msg.sender }}</span>
    <span>{{ msg.message }}</span>
    </div>
  </div>

  <div class="uu-chat-input-row">
      <input type="text" class="uu-input" v-model="newMessage" v-on:keyup.enter="sendMessage" placeholder="Skriv ett meddelande">
      <button class="uu-btn" v-on:click="sendMessage">
        {{ uiLabels.sendMessage }}
      </button>
      </div>
  </div>
      <div v-else-if="chatState === 'ended'" class="uu-card">
        <h2>Chatten har avslutats av {{ pollId }}.</h2>
        <p>Tack för att du chattade med oss!</p>
      </div>
  </div>
  </div> 
</div>
</template>

<script>
import io from 'socket.io-client';
import router from '../router';
import expertsData from '../../server/data/experts.json';
const socket = io("localhost:3000");
import { uiLabels, lang } from '@/language.js';

export default {
  name: 'LobbyView',
  data: function () {
    return {
      userName: "",
      pollId: "",
      uiLabels,
      lang,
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
    socket.on( "participantsUpdate", p => this.participants = p );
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
    if (this.$route.query.expert) {
    this.pollId = this.$route.query.expert;
    }

    socket.on("chatEnded", () => {
      this.chatState = "ended";
    })
  },
    
  methods: {
    participateInPoll: function () {
      if (!this.userName || !this.pollId) {
        alert("Ange namn och välj programkod");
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

<style src="../assets/UU-theme.css"></style>

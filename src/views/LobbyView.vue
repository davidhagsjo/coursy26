<template>
  <div>
    <div v-if="!joined">
      <h2>{{ uiLabels.ChatWithStudent }} </h2>

      <label>
        Poll / Chatt-ID:
        <input type="text" v-model="pollId" placeholder="Skriv ID">
      </label>
      <label>
        Ditt namn:
        <input type="text" v-model="userName" placeholder="Namn">
      </label>

      <button v-on:click="participateInPoll">
        {{ uiLabels.participateInPoll }}
      </button>
    </div>
    <div v-if="joined">
      <p>Waiting for host to start poll</p>
      {{ participants }}
  </div>
  </div> 

</template>

<script>
import io from 'socket.io-client';
import router from '../router';
const socket = io("localhost:3000");

export default {
  name: 'LobbyView',
  data: function () {
    return {
      userName: "",
      pollId: "inactive poll",
      uiLabels: {},
      joined: false,
      lang: localStorage.getItem("lang") || "en",
      participants: []
    }
  },
  created: function () {
    this.pollId = this.$route.params.id;
    socket.on( "uiLabels", labels => this.uiLabels = labels );
    socket.on( "participantsUpdate", p => this.participants = p );
    socket.on( "startPoll", () => this.$router.push("/poll/" + this.pollId) );
    socket.emit( "joinPoll", this.pollId );
    socket.emit( "getUILabels", this.lang );
  },
  methods: {
    participateInPoll: function () {
      socket.emit("joinPoll", this.pollId);
      socket.emit( "participateInPoll", {pollId: this.pollId, name: this.userName} )
      this.joined = true;
    }
  }
}
</script>

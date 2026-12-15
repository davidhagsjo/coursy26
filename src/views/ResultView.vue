<template>
  <div>
    lang: {{ lang }}
    {{ question.q }}
  </div>
  <BarsComponent v-bind:labels="question.a" v-bind:data="submittedAnswers"/>

  <span>{{ submittedAnswers }}</span>
</template>

<script>
// @ is an alias to /src
import BarsComponent from '@/components/BarsComponent.vue';
import io from 'socket.io-client';
const socket = io("localhost:3000");
import { uiLabels, lang } from '@/language.js';

export default {
  name: 'ResultView',
  components: {
    BarsComponent
  },
  data: function () {
    return {
      lang,
      uiLabels,
      pollId: "",
      question: "",
      submittedAnswers: {}
    }
  },
  created: function () {
    this.pollId = this.$route.params.id
    
    socket.on("submittedAnswersUpdate", update => this.submittedAnswers = update);
    socket.on("questionUpdate", update => this.question = update );
    
    socket.emit( "joinPoll", this.pollId );
  }
}
</script>

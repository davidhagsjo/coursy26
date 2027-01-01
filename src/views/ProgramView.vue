<!--Större delen av sidan har återskapats från UU.se med hjälp av ChatGPT AI. Undantaget är "flip-card" under main.-->
<template>
  <div class="program-view uu-seal-bg">
    
  
    <div class="container breadcrumbs">Uppsala universitet / Utbildning / {{ cards[0]?.name }}</div>
  
    <div class="container page-layout">
      <aside class="side-menu" aria-label="Sidomeny">
        <ul>
          <li class="active menu-heading">Utbildning <span class="menu-arrow">⌃</span></li>
          <li class="subitem">Kurser och program</li>
          <li class="subitem">Ämnesområden</li>
          <li class="subitem">Bostad och ekonomi</li>
          <li class="subitem">Uppsala eller Visby?</li>
          <li class="subitem">Studentliv</li>
          <li class="subitem">Anmälan och antagning</li>
          <li class="subitem">Utbildning för yrkesverksamma</li>
          <li class="subitem">Forskarutbildning</li>
          <li class="subitem">Kontakt</li>
          <li class="menu-heading">Forskning<span class="menu-arrow">⌄</span></li>
          <li class="menu-heading">Samverkan och innovation<span class="menu-arrow">⌄</span></li>
          <li class="menu-heading">Om universitetet<span class="menu-arrow">⌄</span></li>
          <li class="menu-heading">Kontakt och organisation<span class="menu-arrow">⌄</span></li>
        </ul>
      </aside>
  
      <main>
        <div class="flip-card" v-on:click="!isFlipped && flipCard()" >
          <div class="flip-card-inner" v-bind:style="rotation">
            <div class="flip-card-front" v-bind:title="uiLabels.flipTitleFront">
              <Card
                v-for="(item, kod) in cards"
                v-bind:key="kod"
                v-bind:card="item"
                />
            </div>
            <div class="flip-card-back">
              <div class="cardItem">
                <DiagramView v-bind:programID="$route.params.id" v-on:click.stop/> 
                <button v-on:click.stop = "flipCard" class="flip-button" v-bind:title = "uiLabels.flipTitleBack">
                    <img src="/img/flip-back-arrow.svg" class="flip-arrow">
                </button>
              </div>
            </div>
          </div>
        </div>
        <!--Här börjar resten av sidan med information från respektive program, i det här fallet STS-programmet.-->
        <p class="intro">Hur förändrar ny teknik vårt samhälle? På STS kombinerar du ingenjörsvetenskap med kunskap om människor, miljö och samhällsutveckling för att förstå och utveckla framtidens tekniska system.</p>
        <div class="content-layout">
          <div class="program-content">
            <section class="program-section">
              <h2>Anmälan och behörighet</h2>
              <div class="admission-tabs"><span class="selected">Hösten 2026</span><span>Hösten 2027</span></div>
              <div class="admission-box">
                <p>Information om studiestart, studieort och behörighetskrav.</p>
                <div class="static-row"><span class="arrow">⌄</span><span>Uppsala, 100 %, Campus, Svenska</span></div>
              </div>
            </section>
  
            <section class="program-section">
              <h2>Om programmet</h2>
              <p>Utbildningen kombinerar tre ämnesområden:</p>
              <ul><li>Humaniora och samhällsvetenskap</li><li>Ingenjörsvetenskap</li><li>Teknisk specialisering</li></ul>
              <p>Studierna omfattar bland annat matematiska modeller, filosofi, samhällsgeografi och maskininlärning. Du kan fördjupa dig inom informationsteknik och AI eller tekniska system för exempelvis energi och infrastruktur.</p>
              <p>En viktig del av utbildningen är att analysera hur teknik och samhälle påverkar varandra, med hänsyn till ekonomiska, kulturella och miljömässiga förutsättningar.</p>
            </section>
  
            <section class="program-section">
              <h2>Karriär och framtid</h2>
              <p>Efter utbildningen kan du arbeta med exempelvis IT, energi, samhällsbyggnad, finans eller infrastruktur. Konsultarbete och projektledning är vanliga karriärvägar. Utbildningen kan även vara en grund för företagande eller forskning.</p>
            </section>
  
            <section class="program-section">
              <h2>Programöversikt</h2>
              <p>Under utbildningens fem år varvas teori med projekt, ofta tillsammans med företag. Ett tekniskt projekt genomförs under årskurs tre. Under det fjärde året ingår en uppsats i ett samhällsvetenskapligt eller humanistiskt ämne, och i årskurs fem avslutas programmet med ett tekniskt examensarbete.</p>
              <h3>Kurser inom programmet</h3>
              <p class="static-row">Studieplan och ämnesöversikt</p>
              <h3>Studera utomlands</h3>
              <p>Det finns möjligheter att förlägga en del av studierna vid ett utländskt universitet och läsa både tekniska och samhällsvetenskapliga ämnen.</p>
            </section>
  
            <section class="program-section">
              <h2>Om undervisningen</h2>
              <p>Föreläsningar, seminarier, laborationer och fallstudier kombineras med grupparbeten. Genom projekt utvecklar du förmågan att samarbeta, analysera problem och presentera resultat.</p>
            </section>
  
            <section class="program-section">
              <h2>Examen</h2>
              <p>Civilingenjörsexamen (Master of Science in Engineering).</p>
            </section>
  
            <section class="program-section">
              <h2 class="static-row plan-row">Utbildningsplan <span class="arrow">⌄</span></h2>
              <h2 class="static-row plan-row">Studieplan <span class="arrow">⌄</span></h2>
            </section>
  
            <section class="program-section">
              <h2>Tidigare antagningspoäng</h2>
              <h3>Hösten 2026 · Uppsala, campus</h3>
              <div class="stats">
                <div class="stat"><strong>20,72</strong><small>BI</small></div>
                <div class="stat"><strong>20,85</strong><small>BII</small></div>
                <div class="stat"><strong>1,65</strong><small>HP</small></div>
                <div class="stat"><strong>–</strong><small>BF</small></div>
                <div class="stat"><strong>86</strong><small>Antal antagna</small></div>
              </div>
              <p class="static-row">Fler terminer och förklaringar till statistiken</p>
            </section>
  
            <section class="program-section contact-card">
              <h2>Är programmet rätt för dig?</h2>
              <p>Studentperspektiv på utbildningen.</p>
            </section>
            <section class="program-section contact-card">
              <h2>Kontakt</h2>
              <p>Studievägledning<br>studievagledare-sts@uu.se</p>
            </section>
          </div>
  
          <aside class="contents" aria-label="Innehåll på sidan">
            <h2>Innehåll på sidan</h2>
            <ul>
              <li>Anmälan och behörighet</li><li>Om programmet</li>
              <li>Karriär och framtid</li><li>Programöversikt</li>
              <li>Om undervisningen</li><li>Examen</li>
              <li>Utbildningsplan</li><li>Studieplan</li>
              <li>Tidigare antagningspoäng</li><li>Är programmet rätt för dig?</li><li>Kontakt</li>
            </ul>
          </aside>
        </div>
  
        <div class="extra-cards">
          <article><h3>Antagen eller reserv</h3><p>Information om programstart och registrering.</p></article>
          <article><h3>Student vid universitetet</h3><p>Information för dig som redan studerar.</p></article>
        </div>

      <div class="uu-program-chat-box">
  <h3>Har du frågor om utbildningen?</h3>
  <div class="uu-program-chat-buttons">
    <router-link :to="{ path: '/lobby/', query: { expert: expertId } }" class="uu-program-chat-btn">
      <span class="uu-status-dot" :class="onlineExperts[expertId] ? 'uu-online' : 'uu-offline'"></span>
      Chatta med student på programmet
    </router-link>
    <router-link :to="{ path: '/lobby/', query: { expert: 'SYV' } }" class="uu-program-chat-btn secondary">
      <span class="uu-status-dot" :class="onlineExperts['SYV'] ? 'uu-online' : 'uu-offline'"></span>
      Chatta med studievägledare (SYV)
    </router-link>
  </div>
</div>

</main>
</div>
  
    <footer>
      <div class="container">
        <div class="footer-grid">
          <div><h3>Kontakt</h3><p>Uppsala universitet<br>Box 256, 751 05 Uppsala</p></div>
          <div><h3>Besök oss</h3><p>Universitetsområdet<br>Institutioner och enheter<br>Museer och trädgårdar</p></div>
          <div><h3>Genvägar</h3><p>Press<br>Lediga jobb<br>Organisation</p></div>
        </div>
        <div class="notice">Statisk studieprototyp baserad på programmets informationsstruktur. Inte universitetets officiella webbplats.</div>
      </div>
    </footer>
  </div>
</template>

<script>
import cardsDataSv from '../../server/data/program_card_sv.json'
import cardsDataEn from '../../server/data/program_card_en.json'
import Card from '../components/OneCardView.vue'
import BarDiagram from '../components/BarDiagram.vue'
import DiagramView from '../components/DiagramView.vue'
import { uiLabels, lang } from '@/language.js';
import io from 'socket.io-client';
const socket = io(`http://${window.location.hostname}:3000`);


export default {
  name: "ProgramView",
  components: {
        Card,
        DiagramView,
    },
    data: function () {
      console.log(this.$route.params.id);
        return {
            rotation: {
                transform: "rotateY(0deg)",
                transition: "transform 0.6s"},
            isFlipped: false,
            isFlipping: false,
            uiLabels,
            lang,
            onlineExperts: {}
        }
    },
    computed: {
        cards() {
          const cardsData = this.lang === "sv" ? cardsDataSv : cardsDataEn;
            return [cardsData[this.$route.params.id]]
        },
        expertId() {
          const codeMap = {
            TEL2Y: 'E',
            TST2Y: 'STS',
            TES2Y: 'ES',
            TIE2Y: 'I',
            TIT2Y: 'IT',
            TKT2Y: 'K',
            TMB2Y: 'X',
            TMV2Y: 'W',
            TTF2Y: 'F',
            TTM2Y: 'F',
            TMA2Y: 'TM'
          };
          return codeMap[this.$route.params.id] || this.$route.params.id;
        }
      
    },

        created: function () {
      socket.on('onlineExpertsUpdate', (experts) => {
        this.onlineExperts = experts;
      });
      socket.emit('getExpertStatus');
    },


    methods: {
      flipCard: function (event) {
        if (this.isFlipping) {
          return;
        }
        this.isFlipping = true;
        this.isFlipped = !this.isFlipped;

        if (this.isFlipped) {
          this.rotation.transform = "rotateY(180deg)";
        } else {
          this.rotation.transform = "rotateY(0deg)";
        }
      
        setTimeout(() => {
          this.isFlipping = false;
        }, 600);
      }
    }
}
</script>

<style scoped>

.flip-card {
    width: 100%;
    perspective: 5000px;
    transition: 0.25s ease;
    position: relative;
    z-index: 2;
}

.flip-card-front:hover {
  transform: scale(1.015);
  transition: transform 0.25s ease;
  cursor: pointer;
}

.flip-card-inner {
    position: relative;
    width: 100%;
    transition: transform 0.6s;
    transform-style: preserve-3d;
}

.flip-card-front,
.flip-card-back {
    width: 100%;
    backface-visibility: hidden;
}

.flip-card-front {
    position: relative;
}

.flip-card-back {
    position: absolute;
    top: 0;
    left: 0;
    height: 100%;
    transform: rotateY(180deg);
}
.flip-button {
    position: absolute;
    top: 0.8rem;
    right: 0.8rem;
    z-index: 10;
    background: rgba(0, 0, 0, 0.65);
    color: white;
    border: none;
    border-radius: 0.375rem;
    padding: 0.35rem 0.7rem;
    font-size: 0.85rem;
}

.flip-button:hover {
    background: rgba(0, 0, 0, 0.85);
    cursor: pointer;
}

.flip-arrow {
    width: 1rem;
    height: 1rem;
    vertical-align: middle;
    filter: invert(1);
}


/* Grundinställningar – typografiska värden och färger från det bifogade UU-designsystemet 8.0.1. */
.program-view {
  --text: var(--uu-dark-gray);
  --muted: var(--uu-gray);
  --line: var(--uu-light-gray);
  --surface: var(--uu-light-gray);
  min-height: 100vh;
  width: 100%;
  max-width: none;
  min-width: 0;
  font-family: var(--uu-font);
  font-size: 1rem;
  font-weight: 400;
  line-height: 1.5;
  margin: 0;
  text-align: left;
}

.program-view, .program-view * { box-sizing: border-box; }
h1, h2, h3 { line-height: 1.5; color: var(--text); font-weight: 500; }
h1 { font-size: 2rem; margin: 0 0 .75rem; padding-bottom: .25rem; letter-spacing: .025rem; }
h2 { font-size: 1.6rem; margin: 0 0 .5rem; }
h3 { font-size: 1.3rem; margin: 2rem 0 .5rem; }
p { margin: 0 0 0.9375rem; }
ul { padding-left: 1.625rem; }

/* Brytpunkter från originalets responsiva grid. */
.container { width: 100%; max-width: 100%; margin: 0 auto; padding: 0 12px; }
@media (min-width: 576px) { .container { max-width: 540px; } }
@media (min-width: 768px) { .container { max-width: 720px; } }
@media (min-width: 992px) { .container { max-width: 960px; } }
@media (min-width: 1200px) { .container { max-width: 1140px; } }
@media (min-width: 1400px) { .container { max-width: 1320px; } }

.breadcrumbs { font-size: 13px; padding: 12px 12px 23px; color: #555; }

/* Sidomeny och programhuvud */
/* 3/12 kolumner för sidomenyn och 9/12 för huvudinnehållet.
   24 px mellanrum motsvarar originalets Bootstrap-gutter. */
.page-layout { display: grid; grid-template-columns: minmax(0, calc(25% - 18px)) minmax(0, 1fr); gap: 24px; align-items: start; }
.page-layout > main { width: 100%; max-width: none; min-width: 0; margin: 0; }
.program-view > header, .program-view > footer { width: 100%; max-width: none; margin-inline: 0; }
.side-menu { border-top: 1px solid var(--line); }
.side-menu ul, .contents ul { list-style: none; padding: 0; margin: 0; }
.side-menu li { border-bottom: 1px solid var(--line); min-height: 48px; padding: 12px; font-size: 14px; }
.side-menu .subitem { padding-left: 32px; }
.side-menu .active { background: var(--surface); font-weight: bold; }
.side-menu .menu-heading { position: relative; display: flex; align-items: center; justify-content: space-between; padding-right: 60px; }
.menu-arrow { position: absolute; right: 0; top: 0; bottom: 0; width: 50px; display: grid; place-items: center; border-left: 1px solid var(--line); color: var(--uu-black); font-size: 18px; background: var(--uu-white); }
.intro { border-top: 1px solid var(--line); border-bottom: 1px solid var(--line); padding: 20px 8px; margin: 20px 0 30px; font-size: 1.3rem; line-height: 1.5; }

/* Textkolumn + innehållsförteckning */
/* Originalets inre Sitevision-grid: 8/12 + 4/12 kolumner. */
.content-layout { display: grid; grid-template-columns: minmax(0, 66.0819%) minmax(0, 1fr); gap: 1.7544%; align-items: start; }
.program-content { min-width: 0; }
.program-section { margin: 0 0 32px; }
.program-section li { padding-bottom: 4px; }
.contents { padding: 0 0 0 0; position: sticky; top: 1rem; }
.contents h2 { font-size: 1.1rem; font-weight: 500; margin: 4px 0 14px; }
.contents li { padding: 12px 16px 12px 22px; font-size: 13px; border-left: 3px solid transparent; }
.contents li:first-child { border-left-color: var(--uu-gray); }

/* Anmälan – helt statiska flikar */
.admission-tabs { display: flex; gap: 0; align-items: flex-end; }
.admission-tabs span { display: block; padding: 11px 19px; background: var(--surface); border: 1px solid var(--line); border-radius: 5px 5px 0 0; }
.admission-tabs .selected { color: var(--uu-black); background: var(--uu-white); border-bottom-color: var(--uu-white); position: relative; z-index: 1; }
.admission-box { margin-top: -1px; border: 1px solid var(--line); padding: 18px 19px; }
.static-row { display: flex; gap: 14px; align-items: center; padding: 12px 18px; background: var(--surface); border: 1px solid var(--line); }
.static-row .arrow { color: var(--uu-black); font-size: 18px; font-weight: bold; }
.plan-row { font-size: 22px; justify-content: space-between; margin-bottom: 12px; }

/* Statistik, kontakt och sidfot */
.stats { display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); background: var(--uu-light-gray); border: 1px solid var(--line); padding: 18px 5px; text-align: center; gap: 4px; }
.stat strong { font-size: 21px; display: block; color: var(--uu-black); }
.stat small { color: var(--muted); line-height: 1.25; display: block; }
.contact-card { background: var(--uu-light-gray); padding: 20px; border: 1px solid var(--line); }
.extra-cards { display: grid; grid-template-columns: 1fr 1fr; gap: 18px; margin: 24px 0 48px; }
.extra-cards article { background: var(--uu-light-gray); border: 1px solid var(--line); padding: 20px; }
.extra-cards h3 { margin-top: 0; }
footer { background: var(--uu-light-gray); border-top: 1px solid var(--uu-light-gray); color: var(--uu-dark-gray); padding: 34px 0; margin-top: 32px; }
.footer-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 32px; }
footer h3 { margin-top: 0; }
footer p { font-size: 14px; }
.notice { margin-top: 24px; padding-top: 16px; border-top: 1px solid var(--uu-light-gray); font-size: 12px; }

/* Responsiv layout */
@media (max-width: 991px) {
  .page-layout { display: block; }
  .side-menu { display: none; }
}
@media (max-width: 767px) {
  .content-layout { grid-template-columns: 1fr; gap: 20px; }
  .contents { position: static; grid-row: 1; border-bottom: 1px solid var(--line); padding-bottom: 16px; }
  .contents ul { columns: 2; }
}
@media (max-width: 650px) {
  h1 { font-size: 25px; }
  h2 { font-size: 21px; }
  .intro { font-size: 16px; }
  .extra-cards, .footer-grid { grid-template-columns: 1fr; }
  .stats { grid-template-columns: repeat(3, 1fr); gap: 16px; }
}

</style>

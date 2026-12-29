 <template>
    <div class="compare-page uu-seal-bg">

<!-- ytan som visas då man valt program att jämföra-->
        <template v-if= "selectedCards.length === 0">
            <p class = "empty-hint">
            {{uiLabels.welcomeJfrSida}}
            </p>
            <p class = "under-text">
            {{uiLabels.explainTextJfrSida}}</p>
        </template>

         <!-- Dropdown meny för att välja vilka program som ska jämföras-->
        <div class = "dropdown-wrapper">
            <button class = "dropdown-button" @click= "isOpen = !isOpen">
                <span> {{uiLabels.jfr}} ({{ selectedCards.length }}/2)</span>
                <span> {{ isOpen ? '^' : '▾' }}</span>
            </button>

            <ul v-if="isOpen" class = "dropdown-list">
                <li
                    v-for= "(item, key) in cards"
                    :key= "key"
                    class = "dropdown-item"
                    :class = "{'is-selected': isSelected(key)}"
                    @click = "toggleCard(item, key)"
                    >
                    <img :src= "item.url" :alt = "item.name" class = "thumb" />. <!--Varje alt. visas som miniatyrbild-->
                    <span class = "program-title">{{ item.name }}</span>
                    <span v-if = "isSelected(key)" class = "badge">Vald</span>
                </li>
            </ul>
        </div>

        <div v-if = "selectedCards.length > 0" class = "Card-Grid">
            <div v-for = "item in selectedCards" :key = "item.name" class = "card-slot">
                <button class = "remove-button" @click.stop = "removeCard(item.name)" title = "Ta bort från jämförelse">
                    x
                </button>
                <div class="cardItem">
                    <DiagramView v-bind:programID ="item.id" @click.stop />
                </div>
                <!--Jag tar den hårdkodade texten från ProgramView till att börja med.-->
                <div class="program-info">
                    <p class="intro">Hur förändrar ny teknik vårt samhälle? På STS kombinerar du ingenjörsvetenskap med kunskap om människor, miljö och samhällsutveckling för att förstå och utveckla framtidens tekniska system.</p>
                    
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
                </div>
            </div>
        </div>
    </div>
</template>



<script>
import cardsDataSv from '../../server/data/program_card_sv.json'
import cardsDataEn from '../../server/data/program_card_en.json'
import Card from '../components/OneCardView.vue'
import { uiLabels, lang } from '@/language.js'
import DiagramView from '../components/DiagramView.vue';
import programInfo from '../views/ProgramView.vue';

export default {
    name: 'ProgramCardView',

    components: {
        Card,
        DiagramView
    },
    data () {
        return {
            lang,
            uiLabels,
            selectedCards: [], //öppnar en array där de valda korten hamnar
            flippedCards: {},
            isOpen: false //styr om dropdown menyn är öppen eller stängd
        }
    },

    computed: {
        cards() {
            return this.lang === "sv"
                ? cardsDataSv
                : cardsDataEn;
            
        }
    },
    methods: {
        isSelected(key) {
            return this.selectedCards.some((c) => c.id === key)
        },
        toggleCard(card, key){ //Om kortet redan valts, ta bort
            if (this.isSelected(key)) {
                this.removeCard(card.name)
                return
            }

            if (this.selectedCards.length >= 2) { //Om 2 kort redan visas byt ut älsta med nya om sådan väljs 
                this.selectedCards.shift()
            }
            this.selectedCards.push({ ...card, id: key})

            if (this.selectedCards.length === 2) {
                this.isOpen =false
            }
        },
        removeCard(name) {
            this.selectedCards = this.selectedCards.filter((c) => c.name !== name)
        },
        flipCard(name) {
            this.flippedCards[name] = !this.flippedCards[name];
        }
    }
}

</script>

<style scoped>

.compare-page {
    font-family: var(--uu-font);
    padding-top: 1.5rem;
    min-height: 100vh;
    position: relative;
    isolation: isolate;
    background-color: var(--uu-white);
    color: var(--uu-dark-gray);
}

.dropdown-wrapper {
    position: relative;
    width: 26rem;
    max-width: 90%;
    margin: 1.5rem auto
}

.dropdown-button {
    width: 100%;
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 0.9rem 1.2rem;
    background-color: var(--uu-light-gray);
    border: 1px solid;
    border-radius: 8px;
    font-family: var(--uu-font);
    font-size: 1rem;
    font-weight: 500;
    cursor: pointer;

}

.dropdown-list {
    position: absolute;
    top: 105%;
    left: 0;
    width: 100%;
    max-height: 23.5rem;
    overflow-y: auto; 
    background: var(--uu-white);
    border: 1px solid var(--uu-gray);
    border-radius: 8px;
    box-shadow: 0 8px 20px rgba(0, 0, 0, 0.15);
    list-style: none;
    padding: 0.4rem;
    margin: 0;
    z-index: 20;
    box-sizing: border-box;

}

.dropdown-item {
    display: flex;
    align-items: center;
    gap: 0.9rem;
    padding: 0.5rem 0.7rem;
    border-radius: 6px;
    cursor: pointer;
    transition: background-color 0.15s;
}

.dropdown-item:hover {
    background-color: var(--uu-light-gray);
}

.dropdown-item.is-selected {
    background-color: #e3eefc
}

.thumb {
    width: 3.5rem;
    height: 2.3rem;
    object-fit: cover;
    border-radius: 4px;
    flex-shrink: 0;

}

.program-title {
    flex: 1;
    text-align: left;
    font-size: 0.95rem;
}

.badge {
    font-size: 0.8rem;
    font-weight: 600;
    color: #185eb3;
}

.Card-Grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 1rem;
    padding: 1rem 2rem;
    margin: 0 auto;
    box-sizing: border-box;
}

.Card-Grid :deep(.cardItem) {
    padding: 0;
    margin: 0;
    background-color: var(--uu-light-gray);
    width: 100%;
    height: auto;
    border-radius: 10px;
    box-shadow: 5px 5px #00000026; 
}
.card-slot {
    position: relative;
    display: grid;
    grid-row: span 2;
    grid-template-rows: subgrid;
}
.remove-button {    /* utöka denna */ 
    position: absolute;
    top: 0.8rem;
    right: 0.8rem;
    z-index: 10;
    background: rgba(0, 0, 0, 0.65);
    color: white;
    border: none;
    border-radius: 6px;
    padding: 0.35rem 0.7rem;
    font-size: 0.85rem;
    cursor: pointer;
}

.remove-button:hover {
    background: rgba(0, 0, 0, 0.85)
}

.empty-hint {
    text-align: center;
    color: var(--uu-gray);
    margin-top: 3rem;
    font-size: 2rem;
}


.Card-Grid :deep(.infoTitle) {
    font-size: 0.9rem;
    width: 100%;
    font-family: 'Work Sans', sans-serif;
    margin: 0 0 0.2rem 0;
}

.Card-Grid :deep(.requirements) {
    display: flex;
    align-items: baseline;
    gap: 1rem;
    margin-left: 20rem;
    margin-top: 0.1rem;
}

.Card-Grid :deep(header h1) {
    position: absolute;
    top: 1.1rem;
    left: 0.7rem;
    width: 100%;
    margin: 0 auto;
    text-align: left;
    color: var(--uu-nav-text);
    font-family: 'Work Sans', sans-serif;
    font-weight: 450;
    text-shadow: 1px 1px 2px rgba(0, 0, 0, 0.5);
    font-size: 1.4rem;

}

.Card-Grid :deep(header h2) {
    position: absolute;
    top: 5.1rem;
    left: 0.7rem;
    width: 50rem;
    margin: 0 auto;
    text-align: left;
    color: var(--uu-nav-text);
    font-family: 'Work Sans', sans-serif;
    font-weight: normal;
    text-shadow: 1px 1px 2px rgba(0, 0, 0, 0.5);
    font-size: 1.3rem;

}

.compare-page :deep(.chartContainer) {
    flex-direction: column;
    align-items: stretch;
    height: auto
}

.compare-page :deep(.barFill) {
    height: 100%;
    width: var(--bar-size);
    border-radius: 0 0.5rem 0.5rem 0;
}

.compare-page :deep(.bar) {
    flex-direction: row;
    align-items: center;
    gap: 0.5rem;
}

.compare-page :deep(.barTrack) {
    order: 2;
    height: 2rem;
    width: auto;
    min-width: 0;
    flex: 1;
    align-items: center;
}

.compare-page :deep(.barLabel) {
    order: 1;
    text-align: right;
    white-space: nowrap;
    flex: 0 0 1rem;
}

.compare-page :deep(.barValue) {
    order: 3;
}

.program-info {
    text-align: left;
}
.intro { border-top: 1px solid var(--line); border-bottom: 1px solid var(--line); padding: 20px 8px; margin: 20px 0 30px; font-size: 1.3rem; line-height: 1.5; }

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
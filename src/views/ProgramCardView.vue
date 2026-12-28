 <template>
    <div class = "compare-page uu-seal-bg">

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
                <div class="flip-card" @click="flipCard(item.name)">
                  <div class="flip-card-inner" :style="{ transform: flippedCards[item.name] ? 'rotateY(180deg)' : 'rotateY(0deg)' }">
                    <div class="flip-card-front">
                      <Card :card="item" />
                    </div>
                    <div class="flip-card-back">
                      <div class="cardItem">
                        <DiagramView v-bind:programID ="item.id" @click.stop />
                        <button @click.stop="flipCard(item.name)" class="flip-button">Visa programinformation</button>
                      </div>
                    </div>
                  </div>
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

@import url('https://fonts.googleapis.com/css2?family=Work+Sans:ital,wght@0,100..900;1,100..900&display=swap');


.compare-page {
    font-family: 'Work Sans', sans-serif;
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
    font-family: 'Work Sans', sans-serif;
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
    height: 35rem;
    border-radius: 10px;
    box-shadow: 5px 5px #00000026; 
   

}
.card-slot {
    position: relative;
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
     font-family: 'Work Sans', sans-serif;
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

/*Flippa korten*/

.flip-card {
  width: 100%;
  height: 35rem;
  perspective: 5000px;
  cursor: pointer;
}

.flip-card-inner {
  position: relative;
  width: 100%;
  height: 100%;
  transition: transform 0.6s;
  transform-style: preserve-3d;
}

.flip-card-front,
.flip-card-back {
  width: 100%;
  height: 100%;
  backface-visibility: hidden;
  overflow: hidden;

}

.flip-card-back {
  position: absolute;
  top: 0;
  left: 0;
  transform: rotateY(180deg);
}





</style>
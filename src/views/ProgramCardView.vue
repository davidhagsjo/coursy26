 <template>
    <div class = "compare-page">

<!-- ytan som visas då man valt program att jämföra-->
        <template v-if= "selectedCards.length === 0">
            <p class = "empty-hint">
            Välkommen till jämförelsesidan för civilingenjörsprogram vid Uppsala Universitet!
            </p>
            <p class = "under-text">
            Här kan du välja att jämföra två program sida vid sida genom att klicka på drop-down menyn ovan!</p>
        </template>

         <!-- Dropdown meny för att välja vilka program som ska jämföras-->
        <div class = "dropdown-wrapper">
            <button class = "dropdown-button" @click= "isOpen = !isOpen">
                <span> Välj utblidningar att jämföra (hårdkodat sv) ({{ selectedCards.length }}/2)</span>
                <span> {{ isOpen ? '^' : '▾' }}</span>
            </button>

            <ul v-if="isOpen" class = "dropdown-list">
                <li
                    v-for= "(item, name) in cards"
                    :key= "item.name"
                    class = "dropdown-item"
                    :class = "{'is-selected': isSelected(item)}"
                    @click = "toggleCard(item)"
                    >
                    <img :src= "item.url" :alt = "item.name" class = "thumb" />. <!--Varje alt. visas som miniatyrbild-->
                    <span class = "program-title">{{ item.name }}</span>
                    <span v-if = "isSelected(item)" class = "badge">Vald</span>
                </li>
            </ul>
        </div>

        <div v-if = "selectedCards.length > 0" class = "Card-Grid">
            <div v-for = "item in selectedCards" :key = "item.name" class = "card-slot">
                <button class = "remove-button" @click.stop = "removeCard(item.name)" title = "Ta bort från jämförelse">
                    x Ta bort (hårdkodat sv)
                </button>
                <div class="flip-card" @click="flipCard(item.name)">
                  <div class="flip-card-inner" :style="{ transform: flippedCards[item.name] ? 'rotateY(180deg)' : 'rotateY(0deg)' }">
                    <div class="flip-card-front">
                      <Card :card="item" />
                    </div>
                    <div class="flip-card-back">
                      <div class="cardItem">
                        <DiagramView @click.stop />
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
import { lang } from '@/language.js';
import DiagramView from './DiagramView.vue';

export default {
    name: 'ProgramCardView',

    components: {
        Card,
        DiagramView
    },
    data () {
        return {
            lang,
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
        isSelected(card) {
            return this.selectedCards.some((c) => c.name ===card.name)
        },
        toggleCard(card){ //Om kortet redan valts, ta bort
            if (this.isSelected(card)) {
                this.removeCard(card.name)
                return
            }

            if (this.selectedCards.length >= 2) { //Om 2 kort redan visas byt ut älsta med nya om sådan väljs 
                this.selectedCards.shift()
            }
            this.selectedCards.push(card)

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
    background: url("data:image/svg+xml;base64,PHN2ZyB2ZXJzaW9uPSIxLjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgdmlld0JveD0iMCAwIDQyNSA2NDIiPjxnIGZpbGw9IiNFREVERUQiIHN0cm9rZS13aWR0aD0iMCI+PHBhdGggZD0iTTQwMy41IDIuNkMzODEuNiA0LjMgMzUxIDkuMyAzNDAuMSAxM2MtMjAuNCA2LjgtNjIuOSAyMS44LTY1LjYgMjMuMi0xLjcuOS01IDIuMS03LjUgMi43LTIuNS42LTkuNyAzLjYtMTYgNi41LTYuMyAzLTE3LjEgOC0yNCAxMS4yLTYuOSAzLjEtMTYuMSA4LjEtMjAuNSAxMC45LTQuNCAyLjktMTEuMiA2LjktMTUuMSA5LTMuOSAyLjEtMTAuMyA2LjEtMTQuMSA5LTMuOSAyLjktOS4zIDYuNS0xMiA3LjktNy4zIDQtMjEuOSAxNS4yLTI4LjkgMjIuMi0zLjQgMy4zLTExLjcgMTEuMy0xOC42IDE3LjctNy41IDctMTUgMTUuMS0xOC45IDIwLjQtNS45IDguMi0xNS43IDIwLjgtMjUuNyAzMy4yLTIuMyAzLTYuMSA4LjYtOC40IDEyLjUtMi4zIDMuOS03LjQgMTIuNS0xMS40IDE5LjEtNCA2LjYtNy42IDEyLjktOCAxNC0xLjYgNC40LTkuOCAyMy4xLTExIDI1LTIuMyAzLjYtMTAgMjMuNi0xNC45IDM5LTIuNiA4LjItNS4zIDE2LjYtNiAxOC41LTIuMiA1LjktNS40IDIxLTYuNiAzMS0uNiA1LjItMiAxNC4yLTMuMSAyMC00LjggMjUuNC00LjcgODguNS4yIDEyNi40IDIuOCAyMi4xIDE4LjcgNzYuMiAzMC42IDEwNC4zIDMuNSA4LjQgNi40IDE1LjUgNi40IDE1LjggMCAuMiAyLjcgNC42IDYuMSA5LjcgMy4zIDUuMSA3LjIgMTEuNiA4LjYgMTQuNSAyLjQgNS4xIDIuNiA1LjMgNi41IDUuM2g0bC0yLTMuM2MtNi4yLTkuOS0yNi44LTU1LjYtMzAuOS02OC4yLTIuNC03LjctNi0xOC41LTcuOS0yNC0xNS00My42LTIxLjItMTIzLjktMTMuMy0xNzIuNiAxLjEtNi40IDEuOS0xMy43IDEuOS0xNi4yIDAtMi40LjctNy44IDEuNS0xMS44LjgtNC4xIDEuOS0xMC4zIDIuNC0xMy45LjUtMy42IDIuMS05LjcgMy42LTEzLjUgMS41LTMuOSAzLjEtOSAzLjYtMTEuNSAyLjUtMTIuMiAxMS45LTM1LjkgMjEuMS01MyAzLjEtNS44IDcuOS0xNS43IDEwLjYtMjIgNC44LTExLjUgMTktMzQuNyAyNS44LTQyLjIgMS44LTIgNC01LjEgNC45LTYuOC45LTEuNyA1LjQtNy44IDEwLTEzLjQgNC41LTUuNyA5LTExLjcgOS44LTEzLjMgNC4zLTguMiAzNi4zLTM1LjYgNTQuNS00Ni43IDUuMS0zLjEgMTUtOS41IDIxLjktMTQuMiA2LjgtNC43IDEzLjItOC44IDE0LjEtOS4yLjktLjMgNy45LTQuNiAxNS43LTkuNCAzMC43LTE5LjUgNzEuMy0zNi43IDEwNy43LTQ1LjggNC41LTEuMSAxMS41LTIuOSAxNS4zLTQgMzguMi0xMC40IDUxLjMtMTIuMiA3NS44LTEwLjZsMTIuNy44VjkuMWMwLTcuOC0uMS04LjEtMi4yLTgtMS4zLjEtOS45LjgtMTkuMyAxLjV6Ii8+PHBhdGggZD0iTTM5NSAzNC42Yy0zLjYuOC0xMi4xIDIuMS0xOSAyLjktMjcgMy4zLTQyLjkgNi43LTYwLjQgMTIuOS01LjQgMS45LTE1LjggNC45LTIzIDYuNy0xMi40IDIuOS0yOCA5LTMzLjcgMTMtMS40IDEtNSAyLjgtOCAzLjktMyAxLjItNi4xIDIuNy02LjkgMy41LS44LjctNC45IDMtOSA1LTQuMSAyLjEtMTUuOCA5LTI2IDE1LjVzLTIwLjggMTIuOS0yMy42IDE0LjNjLTExLjggNi00NS45IDMzLjUtNTQuMyA0My44LTIuNSAzLjEtOC45IDExLTE0LjIgMTcuNi02IDcuMy0xMi4xIDE2LjMtMTUuOSAyMy4zLTMuNSA2LjMtOC40IDE0LjktMTEgMTktNS42IDktMjUuNSA0OC4zLTMwIDU5LjUtMS44IDQuNC00LjggMTEuNC02LjYgMTUuNS0xLjggNC4xLTQuMiAxMC43LTUuMiAxNC42LTEuMSAzLjktMi43IDguNS0zLjcgMTAuMy0uOSAxLjgtMy4xIDkuOC01IDE3LjktMS45IDguMS00LjYgMTkuNC02IDI1LTUuMiAyMC42LTguNiA2Ny43LTYuMyA4Ny43LjQgMy44IDEuMiAxMS41IDEuNyAxNy4xLjYgNS41IDEuNyAxMi43IDIuNSAxNiAuOSAzLjIgMi43IDEyLjIgNC4xIDE5LjkgMi4zIDEzLjIgMTAuMiA0MS45IDEzIDQ3LjUuNyAxLjQgNCAxMC44IDcuNSAyMSA3IDIxLjEgMTMgMzQuNSAyNC40IDU0LjUgMTEuOSAyMSAxMC4zIDE5LjUgMTkuNiAxOS41aDcuOWwtNS4zLTguNGMtMi45LTQuNS02LjItOS42LTcuNC0xMS4xLTEuMi0xLjUtMi4yLTMuMi0yLjItMy42IDAtLjUtMy02LjEtNi42LTEyLjUtNy4yLTEyLjgtMTEuMS0yMC45LTE1LjQtMzIuNC0xLjYtNC4xLTUuMi0xMy40LTcuOS0yMC41LTUuNS0xMy45LTguMy0yMy45LTEwLjEtMzQuOS0uNi0zLjgtMi4yLTguNy0zLjUtMTEtMi42LTQuNi00LjYtMTUuMy03LTM4LjEtLjktOC4zLTIuMy0xOS4zLTMuMi0yNC41LTMuNC0xOS45LTItNTMuNSAzLjItNzIuNSAxLjMtNSAzLjYtMTQuNCA0LjktMjEgMy4zLTE1LjYgOS0zNS40IDExLjctNDAuNiAxLjEtMi4zIDIuNy02LjMgMy40LTguOCA1LTE3LjkgMjIuNy01Ny44IDMzLjktNzYuMSAzLjgtNi4zIDgtMTQuMiA5LjQtMTcuNCAyLjUtNi4zIDQuOC0xMCAxNC41LTIzIDguNy0xMS44IDE2LjQtMjAuMyAyMy4yLTI1LjQgMy4zLTIuNSA4LjctNy4xIDEyLjEtMTAuMSAzLjMtMy4xIDkuNi04LjQgMTQtMTEuOCA0LjMtMy40IDExLjUtOS4xIDE1LjktMTIuNyA0LjQtMy42IDEwLjMtNy43IDEzLTkuMiAyLjgtMS41IDYuOS00LjIgOS4yLTYuMSA2LjYtNS4yIDE1LjgtMTAuMyA0NS44LTI1LjIgMzUuMS0xNy40IDMwLjYtMTUuOCA2OS0yMy43IDkuNC0xLjkgMjAuNC00LjQgMjQuNS01LjQgOC4zLTIuMiA0Ni4yLTcuNiA1OS4yLTguNSA0LjUtLjMgMTAuNy0uOCAxMy42LTEuMWw1LjItLjV2LTUuOGMwLTUuNy0uMS01LjktMy4xLTYuNS01LjMtMS0yMC0uNS0yNi45IDF6Ii8+PHBhdGggZD0iTTM5My41IDU5LjRjLTExLjEgNC44LTE3LjcgMjAuMy0xMS4yIDI2LjQgNCAzLjggNi42IDMgMTItMy44IDYuMi03LjUgMTcuMSA1LjUgMTEuNSAxMy42LTQuNiA2LjYtMTAuMiA3LjEtMTkuMSAxLjQtMTUuNS05LjctMjUuNS0xMS45LTM0LjMtNy4zLTE1LjMgOC0xOS4yIDIyLjItNC45IDE3LjcgOC45LTIuOCAyMC41LjcgMjEuMyA2LjUgMSA2LjktNC41IDEwLjYtMTkuOCAxMy4xLTExLjggMS45LTIyLjYgNS40LTM1LjkgMTEuNS02LjggMy4xLTE2LjkgNy42LTIyLjUgMTAtMTYuNyA3LjEtMTguMiA4LjEtNTMuOSAzNS43LTkuNyA3LjUtMTguOSAxNS41LTIyLjQgMTkuNS0zLjIgMy43LTExLjEgMTIuMi0xNy42IDE4LjktNi41IDYuNi0xMy43IDE0LjktMTUuOSAxOC40LTIuMiAzLjYtNS41IDguMy03LjMgMTAuNS0xMy45IDE3LjEtMzMuNCA1MS43LTM5LjQgNzAtNCAxMi4zLTguOSAzMC45LTkuNiAzNy0uMyAyLjctMS4yIDcuMi0yIDEwLTEuNiA1LjgtNC4yIDIyLjgtNS4xIDMzLS44IDkuOCAxLjMgNDUuOSAzLjEgNTIuNS44IDMgMi40IDEwLjYgMy41IDE2LjggMy45IDIxLjYgMTQuNSA1Ny4zIDIwLjUgNjkuMiAxLjQgMi43IDQuNSAxMC4yIDcuMSAxNi43IDUuOCAxNC43IDMxIDU1LjMgNDkuNiA3OS45bDQgNS40aDE3LjlsLTUuMy02LjRjLTM3LjEtNDQuNC02My4yLTk1LjktNzkuNC0xNTYuNC04LTI5LjgtNy45LTM1LjIuNS0yOS4zIDMuMSAyLjIgNi4xIDIuOCA2LjEgMS4xIDAtMi41IDguMi02LjUgOS41LTQuNyAxLjggMi41IDUuNSAxNy44IDUuNSAyMi45LjEgMi40LjggNi4xIDEuNiA4LjMuOCAyLjIgMy43IDEyLjMgNi41IDIyLjVzNy45IDI1LjcgMTEuMyAzNC41YzMuNSA4LjggNy4xIDE4LjEgOCAyMC43IDUuMSAxNCAzMyA1MSA1My45IDcxLjZsMTUuNiAxNS4yaDkuN2M1LjQgMCA5LjQtLjQgOC44LS44LS41LS41LTQuNS0zLjUtOC45LTYuNy0zOC43LTI4LjMtNzMuNC03OC42LTgyLjQtMTE5LjYtOS41LTQzLjctOS43LTQyLjMgNC40LTQzLjMgMzMuNi0yLjQgMzUuMi0yLjEgMzcuNiA2LjcgMi43IDEwLjIgMjMuMyA0OC4yIDMxLjggNTguNyAyNS44IDMxLjggNTAuMSA1Mi44IDc0LjYgNjQuNSAyOC4zIDEzLjUgNTguOSAyMi4yIDg3LjggMjQuOGw0LjcuNXYtMzkuNmwtNi4zLS42Yy0xNC44LTEuNi0yMi45LTguNy0yOS4yLTI1LjYtMTAuMy0yNy41IDQuNC01OC43IDMwLjUtNjVsNS0xLjJ2LTguOWwtNC4yLjZjLTM3LjkgNS40LTUzIDIxLjUtNTguOCA2Mi40LTIgMTQuNi0yLjIgMTUuMS03LjggMjUuOGwtNS44IDEwLjgtMy44LS4yYy00LjQtLjMtMTIuNi00LjUtMTcuMy04LjktNi4yLTUuOS00LjQtMTQuOCA2LjEtMzEuMyAyLjYtNC4xIDguNy0xNS4zIDEzLjUtMjUgMTUuMi0zMC44IDIyLjUtNDIuMSAyOC43LTQ0LjcgNy40LTMuMSAxNi42LTEuMyAyMi42IDQuNGwyLjggMi41IDQuMS0xLjljNS41LTIuNCAxMS4zLTIuMiAxNC45LjUgNC44IDMuNSA1IDMgNS05Ljd2LTExLjhsLTY2LjctLjJjLTM2LjgtLjEtNzItLjYtNzguMy0xLjItNi4zLS41LTIyLjMtMS41LTM1LjQtMi0xMy4yLS42LTI3LjYtMS44LTMyLTIuNS00LjUtLjgtMTMuOC0xLjUtMjAuOS0xLjUtMTQuOCAwLTEyLjggMS44LTE3LjUtMTUuNS01LjItMTguOC01LjItMjUuMy0uMy0zMC42bDIuNi0yLjggMjMtLjZjNDYuMS0xLjQgOTkuNi0uOSAxMTIuMiAxLjEgOS43IDEuNSAxMi42IDEuNiAyMC4xLjYgNS42LS43IDE3LjgtMSAzNC4yLS43IDE0IC4yIDMzIC4xIDQyLjMtLjJsMTYuNy0uNi0uMS03LjZjLS4xLTQuMi0uNC02LjUtLjYtNS4xLTEgNS41LTYgNi45LTguOSAyLjUtMS41LTIuMy0xLjUtMyAuNC0xMC43IDQuMS0xNi43IDMuOC0yMC44LTEuMy0yMC44LTMuNCAwLTQuOSAyLjctNS42IDkuOS0xLjggMTguNy01LjggMjUuMS0xNSAyMy41LTctMS4yLTctMS41IDEuMi0xMi45IDEwLjYtMTQuOSAxMS43LTE3LjQgOS4yLTIxLjYtMy41LTYuMi01LjctNS4yLTEwLjIgNC41LTMuNyA4LTE0LjYgMjQuNS0xOCAyNy40LS45LjctMy44IDEuMi02LjggMS4xLTcuNi0uMy03LjMtMi43IDItMTIuNyAxNS44LTE3LjIgMjAuNy0yNS44IDE2LjItMjguOC0zLjItMi4xLTMuOC0xLjYtMTAgOC00LjUgNy4xLTIwLjUgMjUuOS0yNi4xIDMwLjgtMy44IDMuMi0xMyA0LjYtMjEuNiAzLjItNC45LS45LTQuOS0zLjEgMC02LjQgMi0xLjQgOS4xLTcgMTUuNy0xMi41IDYuNi01LjYgMTYuMi0xMy40IDIxLjMtMTcuNCA5LjMtNy41IDEwLjctOS41IDcuMy0xMC42LTEuMy0uNC02LjEgMi4zLTE2LjIgOS4zLTEyLjQgOC41LTI2LjggMTcuMi00OC41IDI5LjQtMTIgNi42LTM3LjIgNS44LTMxLjEtMSAzLjMtMy42IDE5LjgtMTEuNCA0My0yMC4yIDIuNi0xIDcuMy0zLjMgMTAuMy01IDMtMS43IDcuOC00IDEwLjctNS4xIDUuNC0yLjEgMjQuNy0xMy43IDI0LjctMTQuOSAwLTUuMy0yLjQtNC44LTIxLjIgNC43LTEwLjEgNS4xLTI0LjEgMTEuNi0zMS4zIDE0LjQtNy4xIDIuNy0yMC42IDguNy0zMCAxMy4yLTE1LjggNy42LTE3LjUgOC4yLTIzLjQgOC4yLTExLjYgMC02LjctNS40IDEwLjctMTIuMSA1LjQtMiAxNS4zLTYuMSAyMi4yLTguOSA2LjktMi45IDIxLjUtOSAzMi41LTEzLjUgNDIuNC0xNy40IDQ1LjctMTkgMzguOC0xOS02LjYgMC0yNS42IDUuNy01NS44IDE2LjctNDguNCAxNy43LTU1LjUgMTkuMi01NS41IDExLjcgMC02LjEgOS44LTExLjkgMjMtMTMuNiA3LjQtLjkgNDkuMi0xMS4xIDU4LjItMTQuMiAyLjYtLjkgOS40LTIuNSAxNS4xLTMuNSAxMC42LTEuOSAxNC43LTMuNCAxNC43LTUuMSAwLTIuNC0zMC45IDEuNC02MS41IDcuNS0zNC44IDYuOS00NC41IDYuMy0zNi40LTIuMSA1LjUtNS43IDQtNS41IDUwLjQtOC40IDQ0LjUtMi44IDQ1LjQtNi42IDEuNS02LjktMzQuMS0uMy0zOS4zLTEuMi0zMi40LTUuOCAzLjMtMi4xIDcuNS0yLjIgNDguNi0uOSAyOS4yLjggMzQuMS41IDMzLjYtMi4yLS4yLTEuMy0xLjktMS45LTYuOC0yLjQtMy42LS4zLTEwLjUtMS4xLTE1LjUtMS43LTQuOS0uNi0xMy43LTEuMS0xOS40LTEuMS0xMi45IDAtMjguMS0xLjgtMzAtMy41LTQuNi00LjQgMTUuNi02LjYgMzguNi00LjIgMTIuNiAxLjMgMTUuMyAxIDE1LjMtMS40IDAtLjQtNS45LTIuMS0xMy4xLTMuOS0yMC4zLTQuOC0yMy43LTctMTYuNy0xMC42IDUuMi0yLjcgMTEuMS0xLjIgMzIuNiA3LjkgMTAuOCA0LjcgMjAuOCA4LjggMjIuMiA5LjIgNS42IDEuNyA2LjQgNC44IDIuOSAxMS43LTMuMiA2LjMtMi40IDI1LjkgMS40IDMzLjggNi4zIDEzLjEgMjcuMSAyMy43IDQzLjUgMjIuMS44LS4xIDEuMi0xLjggMS4yLTUuMSAwLTMuMi0uNS01LjItMS4yLTUuNC0yNC01LjktMzcuMy0yMS4yLTMzLjMtMzguMSAzLjItMTMuNyAxNi4yLTI5LjkgMjYtMzIuNCAyLjgtLjcgNS44LTEuNSA2LjgtMS44IDQuMS0xLjEgMi4yLTguMS0yLjUtOS01LjEtMS01LjUtMi4yLTUuOS0xNi42LS4zLTkuOS0uMi0xMC4yIDItMTAuNSA0LjktLjcgNy4xIDIuMiA2LjUgOC43LS40IDMuOS0uMyA2LjEuNSA2LjUuOC41IDEuMS0yLjcgMS4xLTExLjV2LTEyLjJsLTEzLjIuNmMtNy4zLjMtMTcuOCAxLjYtMjMuMyAyLjctNS41IDEuMi0xNC44IDIuOS0yMC42IDMuOUMzMzQuMyAyNDAuNyAyNjcgMjkwIDI1MSAzMjAuNGMtLjkgMS43LTMgNS4zLTQuNyA3LjktNi43IDEwLjQtMTIuNSAyMy43LTE3LjQgNDAuMi02LjUgMjEuOC00IDIwLTI2LjcgMjAtMTkuNC0uMS0yNi40LTEuMS0yOC45LTQuMy0zLjMtNC40LTEuMi0yMC41IDUuMi00MC4zIDEuOS01LjggNC4xLTEzLjggNS4xLTE3LjggNC0xOCAxNi4xLTQwLjEgMzIuNC01OS42IDQuMi01IDkuOS0xMi4zIDEyLjktMTYuMiA1LjMtNy4zIDI0LjItMjIuMyAzNy42LTI5LjggMi44LTEuNiAxMC01LjkgMTYuMS05LjcgOS40LTUuOCAyMS4xLTExLjQgNjcuOS0zMi44IDkuOS00LjUgMjMuMS03LjQgNjMuMy0xMy42bDExLjItMS43di0xMC42bC0zLjcuNmMtNDIuMyA2LTgyLjggMTcuNS0xMTAuMyAzMS4zLTYuMyAzLjItMTUuMyA3LjYtMjAgOS43LTQuNyAyLjItMTIuNSA2LjMtMTcuNCA5LjItNC44IDIuOC0xMi40IDctMTYuOSA5LjMtMTkuMiA5LjYtMzQuMyAyNS40LTYzLjEgNjYuMi0xNi40IDIzLjItMjYuNSA1Mi0zMi4xIDkxLjYtMS40IDkuNy02LjggMzYuNS03LjUgMzcuMy0uOSAxLTQuMy0uNi04LjQtNC0zLjMtMi43LTguNS0yLjUtMTEuOS40LTMuOCAzLjUtMy45LTIuOC0uMS0yNS43IDYuMy0zNy45IDEwLjItNTAuNyAyNC40LTc4LjYgOS4zLTE4LjQgMTAuNi0yMC4zIDM0LjgtNTIuNCA3LjQtOS44IDM0LjYtMzcuNyA0NS4zLTQ2LjUgMzMuNC0yNy4zIDUyLjYtMzkuOCA3Mi41LTQ3LjEgMTUuNi01LjcgMTYuOC01LjcgMjMuNCAxLjEgMTMgMTMuNSAyNyAxMy4zIDQzLjgtLjUgOC4xLTYuNiA5LjQtNi45IDE1LjMtNCA1LjMgMi44IDE2LjcgMS45IDI1LjYtMS45bDYuMy0yLjZ2LTYuOGMwLTcuNS41LTcuNC03LjEtMi00IDIuOS0xMC44IDYuMy0xMi40IDYuMy0xLjcgMCAuMS0zLjcgNC43LTkuNyA4LjYtMTEuMyAxMC4zLTE2LjQgMTAuMy0zMS44IDAtMjEtNS42LTI3LjgtMjQuNC0yOS43LTMuNi0uNC0zLjYtMi40IDAtMy43IDYuOS0yLjQgMTYuNS0uOSAyNCAzLjhsNC45IDN2LThsLTkuNC00LjVjLTEwLjEtNC44LTE2LjItNS42LTIyLjEtM3ptLTcuNyA0OC4xYzQuOSAyLjMgNS4yIDIuNiA1LjIgNi4yIDAgNS40IDIuMyA4LjMgNi42IDguMyAyLjIgMCAzLjQuNSAzLjQgMS40IDAgMi43LTIuOSAzLjktOCAzLjMtNS41LS43LTggLjgtOCA0LjcgMCAxMy44LTI3LjggMjguMy0zNC41IDE3LjktNC4yLTYuMy0yLjgtMTMuNCAzLTE1LjkgOC45LTMuNyAxMy40LS4zIDcuMSA1LjItNS4zIDQuNi0zLjUgOC42IDMuMSA2LjkgMTAuOS0yLjcgMTguMS0yMSAxMy44LTM1LjEtLjgtMi43LTEuNS01LTEuNS01LjIgMC0xIDUuNC4zIDkuOCAyLjN6bTI0LjItMWMxLjQgMS43LjcgNi45LTEuMSA5LjItMi40IDIuOC0xMC45IDEuMi0xMC45LTIuMSAwLTUuNSA4LjktMTAuOCAxMi03LjF6bS01LjQgMTMzLjNjLjYuNCAxLjQgNC43IDEuNyA5LjcuMyA0LjkuOSAxMCAxLjIgMTEuMi43IDIuMS00IDYuMy03IDYuMy0xLjMgMC0yMS41LTIxLjItMjEuNS0yMi42IDAtNS45IDcuNC00LjQgMTEuNiAyLjMgNC43IDcuNSA4LjMgMTEuMyAxMC42IDExLjMgMi4yIDAgMi40LTIuNy4zLTUuNy00LjMtNi4xLTEuOS0xNS45IDMuMS0xMi41em0tMzIuOSAxMC41YzIuMSAxLjggNS40IDQuNSA3LjQgNS45IDEuOSAxLjQgNS43IDUuNiA4LjQgOS4yIDIuNiAzLjYgNS4yIDYuNiA1LjcgNi42IDEuNiAwIC43IDEuNi0zLjMgNS44LTQuOSA1LTYuNiA1LjEtMTMuNyAxLjItMi45LTEuNi03LTMuNC05LTQtMi0uNy02LjgtMi43LTEwLjctNC41LTMuOC0xLjktOS4yLTQuMS0xMi01LTcuNS0yLjQtOC40LTMuMS02LjMtNS4xIDItMiA3LjYtLjUgMjggNy4zIDEwLjYgNC4xIDE0LjggNC44IDE0LjggMi42IDAtMS42LTEuNi0yLjktNi41LTUuMS04LjktNC4yLTE3LjQtMTAuNS0xNy41LTEyLjktLjEtNS44IDktNyAxNC43LTJ6TTE0Ny41IDQxOWMuOS44IDIuNSAzIDMuNSA1LjFsMS45IDMuNi0zIDQuMWMtNi40IDguOC0xNS42IDYuNS0xNy45LTQuNS0yLjEtOS42IDcuNi0xNC44IDE1LjUtOC4zem0xNDIgNTcuNmMxMC44LjQgMTUuNSAxLjcgMTUuNSA0LjMgMCA1LjktMjggMzUuMS0zMy43IDM1LjEtNyAwLTE5LjMtMjYuNS0xNi4zLTM1LjQgMS41LTQuOCA0LjUtNS43IDE1LjUtNSA1IC40IDEzLjUuOCAxOSAxem02MS41LS4zYzYuMSAyLjEgNS43IDMtMTYuMiA0Ni41LTIxLjUgNDIuNS0yMS41IDQyLjUtMzQuNSAzMy44LTIwLjYtMTQtMjEuNC0yMy44LTQtNDUuNCAyLjktMy43IDguMy0xMC41IDEyLTE1LjIgMTAuOS0xNCAxNC0xNi43IDIxLjctMTkuNCA1LjMtMS44IDE2LjEtMiAyMS0uM3ptMjEuMyA5OC45YzkuNSAxMyAxOC4zIDE3LjggNDYuMiAyNS4xIDUuNiAxLjUgNyA0IDMuOSA3LjEtMy4yIDMuMi0yNS4xLjUtMzkuMS00LjgtMi4xLS44LTYuMy0yLjItOS4zLTMtMTYuNC00LjYtMTcuNS03LTEwLjctMjEuOSA0LjctMTAuMyAzLjQtMTAgOS0yLjV6Ii8+PHBhdGggZD0iTTI4OC42IDc1LjljLTEuMyAyLjUtMi4yIDIuOS03LjQgMy4zLTE2LjQgMS41LTI2IDE0LjctMjAuMSAyNy44IDUuNyAxMi42IDE2LjcgMTYuOSAyOC44IDExLjIgMTIuNS02IDE5LjUgNi45IDcuMSAxMy4zLTQuMiAyLjItNi4zIDEuOS0xMi41LTEuNi04LjUtNC44LTkuNS0zLjktOC45IDcuNC4zIDUuNi45IDkuNCAxLjcgOS45IDIuNCAxLjYgNS4xLjMgNi4xLTIuNy42LTEuNyAxLjEtMy4yIDEuMy0zLjQuMS0uMiAyLjMuMiA1IC45IDkuMyAyLjQgMjAuNC00LjEgMjUuNi0xNS4yIDYuNS0xMy44LTUuOC0zMC4yLTIwLjMtMjYuOC0xNi4xIDMuNy0xNC45IDMuNi0xOC44IDEuNS03LjYtNC4xLTYuOS05LjMgMi4xLTEzLjkgNi43LTMuNSA5LjctMyAxMi43IDEuOSA0LjkgNy45IDkuNCAyLjQgNi41LTcuNy0uOS0zLjUtMS45LTYuOS0yLjEtNy42LS43LTIuNC01LjMtMS4zLTYuOCAxLjd6bS03NiA0MGMtLjMuNC01LjMgNC4xLTExLjEgOC4xLTEzLjkgOS42LTE1LjggMTMuMy02LjIgMTIuMyA2LjgtLjcgMTMuOCA1LjUgMjggMjUgNSA2LjkgNS41IDkuMyAzLjYgMTYtMi4yIDguMSAxLjIgMTAgNi4zIDMuNiAxLjgtMi4zIDcuMy03IDEyLjEtMTAuNiAxMC4zLTcuNiAxMS4yLTEwIDMuMy05LjUtNS43LjQtNy0uNi0xMi45LTkuMi0yLjItMy4zLTYuNC04LjYtOS4zLTExLjctOS4xLTEwLTEwLjctMTMtOS4zLTE3LjcgMS42LTUuNi0xLjktMTAuNi00LjUtNi4zem0tNjAuMSA0MS45Yy0xMi44IDEzLjctMTQuMiAzMC4yLTMuMyAzNi42IDcuMiA0LjIgOS4xIDQuMiAyMi41LS4zIDE3LTUuNyAyMC40LTUuNCAyMS45IDIuNCAxLjggOS43LTcuNCAxNi4yLTE2LjMgMTEuNS05LjQtNS0xMS43LS44LTYuMSAxMC44IDQuNSA5LjEgOC44IDEwLjcgMTAuNiA0IC42LTIuNSAxLjQtMy40IDMuMy0zLjYgNS4zLS42IDcuMS0xLjQgMTEtNC45IDEzLjEtMTEuOSAxMy4yLTMyLjEuMS0zOC40LTcuMy0zLjYtMTYuNy0zLjMtMjUuOS44LTggMy43LTEzIDQuMS0xNi4zIDEuNWwtMi4zLTEuOCAyLjEtNC43YzIuMi01LjEgMy44LTUuNyA3LjctMy4xIDMgMS45IDYuMi41IDcuMS0zLjIuOS0zLjQtMS42LTUuOC04LjQtOC40bC01LjEtMi0yLjYgMi44em0yNTkuMyAxNC45Yy0yLjguNC0zLjIgMS4xLTQuMyA3LjYtMS4xIDYuNiAzLjEgOC45IDcuNSA0LjIgMi43LTIuOSA0LjctMy4xIDcuOC0uOWwyLjIgMS41VjE3MmwtNS4yLjFjLTIuOS4xLTYuNS40LTggLjZ6bS02Ny42IDEzYy02LjggMi40LTcuOCA0LjctNi4yIDE0LjggMS42IDEwLjEuOCAyMi43LTEuOSAzMS41LTIuOCA5LTEuNSA5LjggOS4yIDUgNS4xLTIuMyA1LjgtMy44IDIuNy01LjgtNi4zLTMuOSA3LjctMTYuMiAxOC40LTE2LjIgNC4zIDAgNi41IDYuMiAzLjEgOS0yLjMgMS45LTEuOCAzLjkgMS4xIDQuNiAyLjguNyA0LjggMCAxNC4yLTUuM2w2LjQtMy41LTUtNC42Yy0yLjctMi42LTguOC05LjMtMTMuNi0xNC45LTE0LjctMTcuMi0xNy4zLTE4LjYtMjguNC0xNC42em0xMiAxNC41YzYuNiA3LjEgNi40IDkuMi0uOCAxMi40LTcuNiAzLjQtOC43IDMtOS44LTMuMy0yLjQtMTQuNCAyLjEtMTguMyAxMC42LTkuMXptNjcuNCA3LjFjLS4zIDEuOS0yLjIgNS4yLTQuMiA3LjUtNC4xIDQuOS0zLjggNi4yIDEuNyA2LjJoMy45di04LjVjMC05LjEtLjQtMTAuNS0xLjQtNS4yem0tMzA4LjYuOGMtMS41IDEuOC0zLjYgNS4yLTQuNSA3LjgtMSAyLjUtMi44IDYuNi00LjEgOS0zLjcgNi43LS45IDExLjMgNSA4LjEgMy41LTEuOCA2LjMtLjggMTYuNSA2IDEzLjEgOC44IDEzIDEwLjItLjUgMTEuMy0xOC40IDEuNi0zNC4zIDYuNC0zOC45IDExLjktOCA5LjQtNy41IDE3LjUuNyAxMS43IDYuMy00LjUgMjQuNyAxLjggMzYuNSAxMi42bDUuOCA1LjJ2NS45YzAgMTIuNSAyLjYgMTAuOSAxMS40LTcuMyA1LjctMTEuNyA2LjktMTQuOCA2LjEtMTYuNC0xLjQtMi40LTIuMi0yLjQtNC42LjItNC4xIDQuNi0xMy44IDEuMy0yNS43LTguNy01LjEtNC4zIDIuNC02LjIgMjgtNy4zIDIwLjUtLjggMjUuNy0zLjcgMTYuMS05LjEtMi40LTEuMy05LjctNi0xNi4zLTEwLjQtNi42LTQuNS0xMy44LTktMTUuOS0xMC4xLTYuOS0zLjUtMTAuOS0xMS44LTguNy0xNy44IDItNS4xLTIuOS03LTYuOS0yLjZ6bTE0My41IDI0LjhjLTIuMyAxLTQuOCAyLjktNS43IDQuMy0uOSAxLjQtNS4zIDUuMi05LjcgOC40LTguNiA2LjMtOS42IDguNC00LjUgOS40IDguMiAxLjcgMjYuMyAyMi44IDI1IDI5LjItLjggMy44LjkgNi44IDMuOCA2LjggMyAwIDE2LjEtMTMuMyAxNS4yLTE1LjYtLjMtLjktLjYtMS44LS42LTIgMC0uMi0xLjMtLjQtMi45LS40LTguMyAwLTQuMy0zLjkgNS01IDEyLjUtMS42IDEzLjktMiAxNy45LTUuNyA2LjEtNS40IDcuMy0xMy40IDIuOC0xOC4yLTQuMS00LjUtOC43LTItOS40IDUtLjUgNS44LTIuNyA3LjktNy45IDcuOWgtNC4ybC4xLTcuM2MuMi0xNC45LTExLjYtMjIuOS0yNC45LTE2Ljh6bTkuOCAxMS45YzUuNCA1LjYgNS41IDExLjguMSAxNi4zLTEuNyAxLjQtMTMuNC05LjYtMTMuNC0xMi44IDAtNC45IDkuNS03LjUgMTMuMy0zLjV6bS02MS4xIDQ1LjNjLTUuNSAxLjYtMTEuNSAxNS43LTExLjQgMjYuOS4xIDE3LjQgMTUuMiAzMCAyOS44IDI1IDEyLjEtNC4yIDE1LjMtNy44IDE3LjktMjAgMi4xLTEwLjEgMi0xMC43LTIuMi0xMi44LTIuMS0xLjEtNS4zLTIuNy03LTMuNi01LTIuNi03LjUtMS44LTEwLjEgMy40LTIuNSA0LjktMi42IDkuNy0uMyA5LjIgNi42LTEuNCA2LjktMS40IDcuNi42LjggMi44LTEuOSA3LjgtNC43IDguNi0xNiA0LjMtMjYuNC0xNS43LTE0LjMtMjcuNCA0LjQtNC4zIDQuOC04LjYuOS0xMC0xLjQtLjYtMi42LTEtMi43LS45LS4xIDAtMS43LjUtMy41IDF6bTE5MyAyYy0zLjQgMS4zLTIuNCA0LjIgMS44IDUgMS45LjQgMy42IDEuMiAzLjggMS44IDIuNCA3LjIgMTAuMyA3LjIgOC44LS4xLTEuNC03LTcuMS05LjctMTQuNC02Ljd6bTIyLjUtLjRjLTEuMSAxLjEtLjcgNC42LjggNy4zIDEuNCAyLjQgMS40IDIuMyAxLjUtMi44IDAtNC44LS43LTYuMi0yLjMtNC41em0tMjQgOC4xYy00LjIuOS03LjMgMTMuMi0zLjMgMTMuMiAxLjMgMCA3LjYtMTAuMSA3LjYtMTIuMSAwLTEtMi4yLTEuNi00LjMtMS4xek02My41IDMxNi4yYy00LjMgMTEuOS05LjkgMzguOC05LjMgNDQuOC41IDUuMSA0IDUuNCA2LjkuNiAyLjYtNC41IDQuMS00LjUgMTcuNi0uNyA1LjcgMS42IDEyLjkgMy4zIDE2IDMuNyA4LjggMSAxMSAyLjUgMTIuOCA4LjggMi45IDEwIDcuNiAxMC42IDguNyAxLjEgMS44LTE0LjIgMy4xLTIwLjUgNS44LTI5LjMgNS0xNS40IDMuNy0yMS42LTUuMi0yNS43LTEyLjgtNi0xNi40LTEuNC03IDguOCAzLjggNC4yIDQuMyA1LjMgMy44IDgtLjMgMS44LS44IDYtMS4yIDkuNC0uOCA3LjMtMSA3LjQtOS45IDQuMy0zLjItMS4xLTctMi04LjUtMi0zLjkgMC0zLjktLjQtLjQtNy43bDMuMi02LjgtMi42LS41Yy0xLjUtLjMtNC41LS41LTYuNy0uNWgtNGwtLjMgNi4yYy0uMyA3LjEtMS4yIDcuOC03LjggNi4yLTEyLjMtMy4xLTkuNS0xOS40IDMuNC0yMC4xIDQuOS0uMyA1LjctLjYgNS43LTIuMyAwLTMuOC0xOS44LTkuNy0yMS02LjN6bTE0MC4xIDg5LjdjLTUuMyAxLjEtNS44IDcuMS0uNiA3LjEgMiAwIDE3IDMxLjMgMTcgMzUuNSAwIDIuMS41IDIuNSAyLjkgMi41IDIuOCAwIDMuNy0xLjIgMTMuNy0xOC4xIDEwLjUtMTcuNiAxMi43LTIwLjYgMTcuNS0yNC4xIDMuNi0yLjYgMS4yLTMuNS05LjItMy43LTkuNC0uMi0xMS44IDEtOC45IDQuNCAxLjggMi4yLTExLjcgMjEuNC0xNCAyMC00LjMtMi42LTcuMS0xNy4xLTMuNi0xOC41IDguOS0zLjQtMy4zLTcuNi0xNC44LTUuMXptNjcuNy44Yy0xLjguNi0xLjYgMy4zLjMgNS40IDMuMiAzLjUgMi42IDI3LjItLjggMzMuMy00LjUgNy45LTQuMyA4LjIgNyA4LjkgMjUuNiAxLjcgMjkuNC44IDMxLjItNy44IDEuOC04LjgtLjctMTEuNS01LjItNS40LTcuMyA5LjktMTguNSA4LjEtMTcuNi0yLjdsLjMtMy45IDQuMi4yYzYgLjMgOC4xLTcuOCAyLjMtOC41LTYuMi0uNy03LTEuMS03LTQuMiAwLTMuMiAzLTcgNS40LTcgMyAwIDYuMyAxLjkgNi45IDQgLjQgMS43IDEuMiAyLjEgMy40IDEuOCAzLjItLjMgNS4xLTEyLjIgMi4xLTEzLjMtMS43LS42LTMwLjktMS4zLTMyLjUtLjh6bTcwLjcuMWMtOS45LjMtMTEuMyAxLjItOCA0LjcgMy4zIDMuNiAyLjUgMzQuMy0xLjEgMzguMS0zLjkgNC4yLTIgNS41IDcuMyA1LjJsOC4zLS4zLS4zLTYuOGMtLjMtOC44IDEuMy04LjkgMTIuMy0uNyAxNS43IDExLjcgMjkuMiA5LjMgMjguMy01LS40LTUuOS0zLjItNi44LTUuMy0xLjctMi41IDYtOS4zIDUuNi0xNi4yLS45bC0zLjctMy41IDQuNS0zLjhjNC4zLTMuOCA0LjQtNCA0LjQtOS44LS4xLTEyLjctNy4xLTE2LjMtMzAuNS0xNS41em0xNS44IDljMS43IDIuMiAxLjUgMTEuMy0uNCAxNC0xLjkgMi44LTggMy4xLTguNy40LTMuMy0xMiAzLjEtMjIgOS4xLTE0LjR6bS0zMTEuNS02LjFjLTEuNSAyLjItMS44IDQuOC0xLjcgMTQuMy4xIDE2LjEgMi42IDE5LjYgOSAxMi45IDguNi05LjEgNDAuNS04LjcgNDkgLjYgOC4yIDguOSA5LjUgNi44IDguNi0xNGwtLjctMTVoLTIuOWMtMi4yIDAtMy4zLjctNC42IDMtMi43IDUtNi41IDUuNi0yNy4zIDQuNi0yMC43LTEtMjAuOS0xLjEtMjMuNi01LjctMi41LTQuMS0zLjUtNC4yLTUuOC0uN3ptMzU5LjctMS4xYzAgMi45IDIuMSA1LjQgNC40IDUuNCAzLjkgMCA0LjQgMS44IDQuMiAxNC41LS4yIDEzLjItMSAxNS44LTUuNSAxNy4zLTguNyAzLjEtNC4yIDguMyA3LjMgOC41bDguNi4yVjQwN2gtOS41Yy04IDAtOS41LjMtOS41IDEuNnptLTMxMy4yIDYwYy0yLjguOC0yLjIgMi4yIDIuMyA1LjIgMTEuMSA3LjQgMTMuNiAxMS4xIDE1LjQgMjMuNi45IDUuNS0uNSA2LjUtMTEuNCA3LjYtNC4yLjUtMTIuNyAxLjYtMTkgMi42bC0xMS40IDEuN0w2NiA1MDZjLTItMi41LTMuMi0zLjEtNS41LTIuOC01LjIuNi00LjggNyAxLjIgMTguNyA1LjkgMTEuNSAxMS4zIDE1LjcgMTEuMyA4LjggMC0zLjggMS41LTQuOCA5LTUuOCA2LS45IDIzLjctNSAzMi4yLTcuNSAxLS4zIDIuOS43IDQuOCAyLjYgMy42IDMuNSA1IDMuNyA3LjUgMSAxLjctMS44IDEuNS0yLjYtMy4zLTE5LjItNS41LTE5LjMtNy0yNS4xLTcuNC0yOC44LS4zLTIuMS0xLTIuNi00LjgtMy4yLTYuOC0xLjItMTYuMy0xLjgtMTguMi0xLjJ6bTE0NS40IDU4LjZjLS44LjgtLjggMS43LS4xIDMgMi41IDQuNi0yMi4yIDIxLjgtMzEuMyAyMS44LTUuMyAwLTYgMS4xLTMgNC40IDEgMS4yIDIuNSAzLjcgMy4yIDUuNiAyLjkgNy42IDUuNyA4LjggNi42IDMgLjYtMy45IDEzLTE1IDE2LjYtMTUgMS4zIDAgLjIgOC4yLTIuOCAyMC4yLTQuNiAxOC42LS42IDIwLjQgMTUuMyA2LjcgOC4zLTcuMiAxOC42LTExLjUgMjItOS4zIDYuMiAzLjkgNi45LjEgMS41LTcuN3MtNi42LTcuNi0yMS40IDRjLTQuOSAzLjktNS4xIDEuMi0uNy0xNS41IDQuNi0xNy42IDQuNi0xNi43LjktMTkuNy0zLjUtMy01LTMuMy02LjgtMS41em0tMTA3LjUgMTYuNWMtLjQuMy0uNyAyLjQtLjcgNC41IDAgNC4zLTQuMSAxMC4yLTE4LjkgMjcuOC0xMC4zIDEyLjEtMTUuMSAxOS4zLTE1LjggMjMuNWwtLjUgMy4zIDEyLjYuN2M3IC40IDIwLjIuNCAyOS40IDAgMTguOC0uNyAyMC45LS4zIDI1LjkgNSA0LjcgNS4yIDkuNSAzLjggNi4zLTEuOC0uNi0xLjItMy43LTcuMi02LjktMTMuMi02LjYtMTIuOS05LjItMTQuNS0xMC4xLTYuMy0xLjQgMTEuOS0xMC44IDEwLjEtMTcuNS0zLjMtNC4yLTguMi00LjItOS4xLS45LTEzLjUgMy4zLTQuMiA1LjgtNC40IDcuNC0uNC45IDIuMSAxLjkgMyAzLjYgMyA0LjIgMCAzLjctMi4zLTMuOC0xNy43LTUuOC0xMS43LTcuOC0xNC0xMC4xLTExLjZ6bS0yLjYgNDQuNGMzLjMgNi43IDIuOCA3LjEtOC4zIDYuN2wtOC4zLS4zIDUuOS02LjNjNi45LTcuMyA3LjMtNy4zIDEwLjctLjF6bTE1OC4zIDUuN2MtMTkuNCAxMC4xLTI2LjMgMTIuNy0zMy4xIDEyLjUtOC40LS40LTguNC4xIDEuMiA5LjcgNy4yIDcuMiA4LjUgOC4xIDkgNi40IDEuNy01LjEgMi42LTYuNCA0LjUtNi40IDguOSAwIDIxLjUgMTUuMiAxMy4zIDE2LjItNC41LjUtMy43IDIuNCAyLjcgNi4yIDcuOSA0LjYgMTQuNiA1LjIgMTMgMS0xLjctNC4zLTEuMS0xMy40IDEuNC0yMy45IDYuMy0yNi4zIDQuMi0zMC4yLTEyLTIxLjd6bTMuNiA2LjRjMCAyLjgtNS4zIDE3LjgtNi4yIDE3LjgtMS4zIDAtOC44LTcuNy04LjgtOSAwLTEuMyAxMS44LTEwIDEzLjYtMTAgLjggMCAxLjQuNSAxLjQgMS4yem00MS43IDE2LjNjLTUuNSAxMS41LTMuNCAxNy42IDMuNSAxMC43IDYuMi02IDEzLjgtNS4xIDExLjEgMS41LS42IDEuNS0yLjEgNS4yLTMuMiA4LjFMMzQxIDY0MmgxNGwyLjQtNS41YzMuOC04LjUgOC45LTguNyAxMi4zLS4zIDIuMiA1LjQgNS4yIDUuMiA3LjYtLjUgMy40LTguNCA0LjEtNy45LTIwLjMtMTYuMi0yMi44LTcuNi0yMy4xLTcuNy0yNS4zLTN6bS0xNTcuNiAxNS42Yy0zLjQuNC01LjEgMS40LTcuMyA0LTQuOSA1LjgtNC43IDUuOSAxNS40IDUuOSAxNy42IDAgMTguMS0uMSAxNi40LTEuOS00LjktNS40LTE2LjUtOS4yLTI0LjUtOHptMjI4LjggMS4xYy0uNyAxLjQtLjMgMi4xIDIgMy4zIDEuNi44IDMuMiAyLjQgMy42IDMuNS45IDIuOSAxMS41IDMgMTEuNS4xIDAtMS4xIDEuMi0yLjkgMi43LTQuMSA0LjItMy4zIDEuOC00LjUtOS4zLTQuNS04IDAtOS43LjMtMTAuNSAxLjd6Ii8+PC9nPjwvc3ZnPg==") no-repeat right bottom / contain;
    min-height: 100vh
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
    background-color: #f3f3f3;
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
    background: white;
    border: 1px solid #ccc;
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
    background-color: #efefef;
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
    background-color: #e5e3e3;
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
    color: #555;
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
    color: white;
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
    color: white;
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
}

.flip-card-back {
  position: absolute;
  top: 0;
  left: 0;
  transform: rotateY(180deg);
}





</style>
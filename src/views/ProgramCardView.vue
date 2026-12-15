 <template>
 <div class = "Card-Grid">
        <Card
            v-for="(item, kod) in cards"
            v-bind:key="kod"
            v-bind:card="item"
                />
</div>

</template>



<script>
import cardsDataSv from '../../server/data/program_card_sv.json'
import cardsDataEn from '../../server/data/program_card_en.json'
import Card from '../components/OneCardView.vue'
import { lang } from '@/language.js';

export default {
    name: 'ProgramCardView',
    components: {
        Card
    },
    data: function () {
        return {
            lang,
        }
    },
    computed: {
    cards() {
        const cardsData = this.lang === "sv"
            ? cardsDataSv
            : cardsDataEn;

        return [cardsData[this.$route.params.id]];
    }
},
}

</script>

<style scoped>

@import url('https://fonts.googleapis.com/css2?family=Work+Sans:ital,wght@0,100..900;1,100..900&display=swap');

.Card-Grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    grid-template-rows: repeat(3, 1fr);
    gap: 10px;
}

.Card-Grid :deep(.cardItem) {
    padding: 0rem;
    margin: 0 20px 20px 20px;
    background-color: rgba(229, 227, 227, 0.754);
    width: 100%;
    height: 35rem;
    border-radius: 10px;
    box-shadow: 5px 5px #00000026; 

}


.infoRow {
    display: flex;
    align-items: flex-start;
    gap: 2.3rem;

}

.infoRow img {
    flex-shrink: 0;
    width: 2rem;
    height: 2rem;
    margin-top: 2rem;
  
}

.infoText {
    flex: 1;
    min-width: 0;
}

.infoRow p {
    flex: 1;
    min-width: 0;
    margin: 0;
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

.requirements h4, p {
    margin: 0;
}

header{
    overflow: hidden;
    position: relative;
    width: 100%;
    background-color: #000;
    border-radius: 10px 10px 0 0;

}
.Card-Grid :deep(header h1) {
    position: absolute;
    top: 1.5rem;
    left: 1rem;
    width: 100%;
    margin: 0 auto;
    text-align: left;
    color: white;
    font-family: 'Work Sans', sans-serif;
    font-weight: 450;
    text-shadow: 1px 1px 2px rgba(0, 0, 0, 0.5);
    font-size: 1.5rem;

}

header h2 {
    position: absolute;
    top: 4.5rem;
    left: 2rem;
    width: 50rem;
    margin: 0 auto;
    text-align: left;
    color: white;
    font-family: 'Work Sans', sans-serif;
    font-weight: normal;
    text-shadow: 1px 1px 2px rgba(0, 0, 0, 0.5);

}


header img {
    display: block;
    width: 100%;
    opacity: 0.7;
    display: block;
    border-radius: 10px 10px 0 0;

}


</style>
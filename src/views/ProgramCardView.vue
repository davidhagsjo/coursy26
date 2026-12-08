 <template>
 <div class = "Card-Grid">
        <Card
            v-for="item in cards"
            v-bind:key="item.id"
            v-bind:card="item"
                />
</div>

</template>



<script>
import cardsData from '../../server/data/program_card_sv.json'
import Card from '../components/OneCardView.vue'

export default {
    name: 'ProgramCardView',
    components: {
        Card
    },
    data: function () {
        return {
            cards: cardsData
        }
    },
}

</script>

<style scoped>

</style>
<template>

<div class  = "cardItem">

    <header>
        <img v-bind:src="card.url" v-bind:alt="card.name">
        <h1>{{card.name}}</h1>
        <h2>{{card.hp}} <br>
            {{ card.time }} 
        </h2>
    </header>

<div class = "cardContent">
    <div class = "infoRow">
        <img v-bind:src = "icons.about_image" alt="Om programmet" class="icon">
        <div class = "infoText">
        <h3 class="infoTitle">{{ card.about_title }}</h3>
        <p>{{card.about}}</p>
        </div>
    </div>


    <div class = "infoRow">
        <img v-bind:src = "icons.forYou_image" alt="För dig" class="icon">
        <div class = "infoText">
        <h3 class="infoTitle">{{ card.forYou_title }}</h3>
        <p>{{ card.forYou }}</p>
        </div>
    </div>
    <div class = "infoRow">
         <img v-bind:src = "icons.international_image" alt="Internationella möjligheter" class="icon">
        <div class = "infoText">
        <h3 class="infoTitle">{{ card.international_title }}</h3>
        <p>{{card.international}}</p>
        </div>
    </div>

    <div class = "infoRow">
        <img v-bind:src = "icons.career_image" alt="Karriärmöjligheter" class="icon">
        <div class = "infoText">
        <h3 class="infoTitle">{{ card.career_title }}</h3>
        <p>{{card.career}}</p>
        </div>
    </div>


</div>
    <div class = "requirements">
        <h4> {{ card.requirements_title }}</h4>
        <p>{{card.requirements}}</p>
    </div>
</div>

</template>
<script>

import programCardIcons from '../../server/data/program_card_icons.json'

export default {
    name: 'OneCardView',
    props: {
        card: Object
    },

    data: function () {
        return {
            icons: programCardIcons.program_card_icons
        }
    },
}

</script>

<style>
.cardItem {
    padding: 0rem;
    margin: 0 20px 20px 20px;
    background-color: var(--uu-card-bg);
    width: 100%;
    height: 35rem;
    border-radius: 10px;
    box-shadow: 5px 5px #00000026; 
}
</style>

<style scoped>

@import url('https://fonts.googleapis.com/css2?family=Work+Sans:ital,wght@0,100..900;1,100..900&display=swap');

.cardContent {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    grid-template-rows: auto;
    grid-gap: 2.8rem;
    margin-top: 1rem;
    margin-left: 4rem;
    margin-right: 4rem;
    text-align: left;
    font-family: 'Work Sans', sans-serif;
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

.infoTitle {
    font-size: 1.1rem;
    width: 100%;
    font-family: 'Work Sans', sans-serif;
    margin: 0 0 0.2rem 0;
}

.requirements {
    display: flex;
    align-items: baseline;
    gap: 1rem;
    margin-left: 36rem;
    margin-top: 3rem;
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
header h1 {
    position: absolute;
    top: 1.5rem;
    left: 2rem;
    width: 100%;
    margin: 0 auto;
    text-align: left;
    color: white;
    font-family: 'Work Sans', sans-serif;
    font-weight: 450;
    text-shadow: 1px 1px 2px rgba(0, 0, 0, 0.5);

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

@media (prefers-color-scheme: dark) {
    .icon {
        filter: brightness(0) invert(1);
    }
}




</style>
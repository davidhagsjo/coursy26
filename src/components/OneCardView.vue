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
  padding: 0;
  margin: 0 0 20px 0;
  background-color: rgba(229, 227, 227, 0.754);
  width: 100%;
  min-height: 35rem;
  box-sizing: border-box;
  border-radius: 10px;
  box-shadow: 5px 5px #00000026;
}
</style>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Work+Sans:ital,wght@0,100..900;1,100..900&display=swap');

.cardContent {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 2.2rem 2.8rem;
  margin: 1.5rem 3rem 0;
  text-align: left;
  font-family: 'Work Sans', sans-serif;
}

.infoRow {
  display: flex;
  align-items: flex-start;
  gap: 1.5rem;
}

.infoRow img {
  flex-shrink: 0;
  width: 2rem;
  height: 2rem;
  margin-top: 0.2rem;
}

.infoText {
  flex: 1;
  min-width: 0;
}

.infoRow p {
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
  justify-content: flex-end;
  align-items: baseline;
  flex-wrap: wrap;
  gap: 0.5rem 1rem;
  margin: 2.5rem 3rem 0;
  padding-bottom: 1.5rem;
  text-align: right;
  font-family: 'Work Sans', sans-serif;
}

.requirements h4,
.requirements p {
  margin: 0;
}

/* Header med flex-overlay så texten aldrig krockar eller sticker ut */
header {
  overflow: hidden;
  position: relative;
  width: 100%;
  background-color: #000;
  border-radius: 10px 10px 0 0;
}

header img {
  display: block;
  width: 100%;
  min-height: 11rem;
  object-fit: cover;
  opacity: 0.7;
  border-radius: 10px 10px 0 0;
}

header h1 {
  position: absolute;
  top: 1.5rem;
  left: 2rem;
  right: 2rem;
  margin: 0;
  text-align: left;
  color: white;
  font-family: 'Work Sans', sans-serif;
  font-weight: 450;
  text-shadow: 1px 1px 2px rgba(0, 0, 0, 0.5);
  font-size: 2rem;
  line-height: 1.2;
}

header h2 {
  position: absolute;
  bottom: 1.25rem;
  left: 2rem;
  right: 2rem;
  margin: 0;
  text-align: left;
  color: white;
  font-family: 'Work Sans', sans-serif;
  font-weight: normal;
  text-shadow: 1px 1px 2px rgba(0, 0, 0, 0.5);
  font-size: 1.25rem;
  line-height: 1.3;
}

/* Mobil / smalt fönster – samma brytpunkt som headern */
@media screen and (max-width: 50em) {
  .cardContent {
    grid-template-columns: 1fr; /* Stapla informationsblocken i en kolumn */
    gap: 1.5rem;
    margin: 1.25rem 1.25rem 0;
  }

  .infoRow {
    gap: 1rem;
  }

  .requirements {
    justify-content: flex-start;
    text-align: left;
    margin: 1.5rem 1.25rem 0;
    padding-bottom: 1.25rem;
  }

  header img {
    min-height: 9rem;
  }

  header h1 {
    top: 1rem;
    left: 1.25rem;
    right: 1.25rem;
    font-size: 1.4rem;
  }

  header h2 {
    bottom: 1rem;
    left: 1.25rem;
    right: 1.25rem;
    font-size: 1rem;
  }
}
</style>
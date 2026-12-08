<template>
<div class  = "cardItem">

    <header>
        <img v-bind:src="card.url" v-bind:alt="card.name">
        <h1>{{card.name}}</h1>
        <h2>{{card.hp}} hp</h2>
    </header>

   
<div class = "cardContent">
    <p>{{card.about}}</p>
    <p>{{card.career}}</p>
    <p>{{card.international}}</p>
    <p>{{ card.forYou }}</p>


</div>
</div>
</template>

<script>


export default {
    name: 'OneCardView',
    props: {
        card: Object
    },
}

</script>

<style>
.cardItem {
    padding: 15px;
    margin: 0 20px 20px 20px;
    background-color: rgba(203, 211, 213, 0.591);
    width: 100%;
    height: 35rem;
    width: 100%;
}
</style>

<style scoped>

@import url('https://fonts.googleapis.com/css2?family=Work+Sans:ital,wght@0,100..900;1,100..900&display=swap');

.cardContent {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    grid-template-rows: auto;
    grid-gap: 5.5rem;
    margin-top: 3rem;
    margin-left: 4rem;
    margin-right: 4rem;
    text-align: left;
    font-family: 'Work Sans', sans-serif;
}


header{
    overflow: hidden;
    position: relative;
    width: 100%;
    background-color: #000;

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

}

header img {
    display: block;
    width: 100%;
    opacity: 0.7;

}




</style>
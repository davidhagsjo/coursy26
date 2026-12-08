<template>
<div class  = "cardItem">

    <header>
        <img v-bind:src="card.url" v-bind:alt="card.name">
        <h1>{{card.name}}</h1>
        <h2>{{card.hp}} HP</h2>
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


<style scoped>
.cardItem {
    padding: 20px;
    margin: 20px;
    background-color: rgb(84, 204, 241);
}


header{
    overflow: hidden;
    position: relative;
    width: 100%;

}
header h1 {
    position: absolute;
    top: 3.5rem;
    left: 4rem;
    width: 50rem;
    margin: 0 auto;
    text-align: left;
    color: white;

}

header h2 {
    position: absolute;
    top: 7rem;
    left: 4rem;
    width: 50rem;
    margin: 0 auto;
    text-align: left;
    color: white;

}

header img {
    width: 100%;
}




</style>
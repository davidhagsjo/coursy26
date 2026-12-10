<template>
    <div class= "card_header">
        <img :src ="program.url" :alt = "program.name">
            <div class = "header_text">
                <h1>{{ program.name }}</h1>
                <h2>{{ program.hp }}
                    {{ program.time }}
                </h2>
            </div>
    </div>
       
</template>

<script>

    export default {
        name: 'ProgramOverviewView',
        props: {
            program: {
                type: Object,
                required: true
            }
        }
    }

</script>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Work+Sans:ital,wght@0,100..900;1,100..900&display=swap');

.card_header{
    overflow: hidden;
    position: relative;
    width: 100%;
    background-color: #000;
    border-radius: 10px 10px 0 0;

}

.header_text {
    position: absolute;
    top: 1.5rem;
    left: 2rem;
    right: 2rem; 
    text-align: left;
    color: white;
    font-family: 'Work Sans', sans-serif;

}

.card_header h1 {
    position: absolute;
    top: 1.5rem;
    left: 2rem;
    width: 100%;
    margin: 0 auto;
    text-align: left;
    color: white;
    font-family: 'Work Sans', sans-serif;
    font-weight: 450;
    text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.5);
    font-size: 3.4rem;
    

}

.card_header h2 {
    position: absolute;
    top: 12rem;
    left: 2rem;
    width: 50rem;
    margin: 0 auto;
    text-align: left;
    color: white;
    font-family: 'Work Sans', sans-serif;
    font-weight: normal;
    text-shadow: 2px 2px 3px rgba(0, 0, 0, 0.5);
    font-size: 2.5rem;

}


.card_header img {
    display: block;
    width: 100%;
    opacity: 0.7;
    display: block;
    border-radius: 10px 10px 0 0;

}

</style>
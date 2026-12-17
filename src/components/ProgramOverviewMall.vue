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
    border-radius: 10px 10px 10px 10px;
    display: grid;
    margin-top: 1rem;
    box-shadow: 5px 5px #70707036;

}
.card_header:hover {
  transform: scale(1.015);
  cursor: pointer;
  transition: 0.15s ease;
}

.header_text {
    position: absolute;
    top: 1.5rem;
    left: 1rem;
    right: 2rem; 
    text-align: left;
    color: white;
    font-family: 'Work Sans', sans-serif;

}

.card_header h1 {
    margin: 0;
    font-weight: 450;
    text-shadow: 4px 4px 8px rgba(0, 0, 0, 0.5);
    font-size: clamp(1rem, 5vw, 2rem);

}

.card_header h2 {
    margin: 0.5rem 0 0 0;
    font-weight: normal;
    text-shadow: 4px 4px 8px rgba(0, 0, 0, 0.5);
    font-size: clamp(0.85rem, 2.5vw, 1.3rem);

}


.card_header img {
    display: block;
    width: 100%;
    opacity: 0.7;
    display: block;
    border-radius: 10px 10px 10px 10px;

}

</style>
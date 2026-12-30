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

.card_header {
  overflow: hidden;
  position: relative;
  width: 100%;
  box-sizing: border-box;
  background-color: #000;
  border-radius: 10px;
  margin-top: 1rem;
  box-shadow: 5px 5px #70707036;
  transition: transform 0.15s ease;
}

.card_header:hover {
  transform: scale(1.015);
  cursor: pointer;
}

.card_header img {
  display: block;
  width: 100%;
  min-height: 11rem; /* Ser till att bilden inte blir för låg för texten på mobil */
  object-fit: cover; /* Gör att bilden fyller utan att bli utdragen */
  opacity: 0.7;
  border-radius: 10px;
}

.header_text {
  position: absolute;
  inset: 0; /* Täcker hela kortet */
  display: flex;
  flex-direction: column;
  justify-content: space-between; /* Håller titel överst och hp/tid underst */
  padding: 1.5rem 2rem;
  box-sizing: border-box;
  text-align: left;
  color: white;
  font-family: 'Work Sans', sans-serif;
}

.card_header h1 {
  margin: 0;
  font-weight: 450;
  text-shadow: 4px 4px 8px rgba(0, 0, 0, 0.5);
  font-size: 2rem;
  line-height: 1.2;
}

.card_header h2 {
  margin: 0.5rem 0 0;
  font-weight: normal;
  text-shadow: 4px 4px 8px rgba(0, 0, 0, 0.5);
  font-size: 1.3rem;
}

/* Mobil / smalt fönster – samma brytpunkt som headern */
@media screen and (max-width: 50em) {
  .header_text {
    padding: 1rem 1.25rem;
  }

  .card_header h1 {
    font-size: 1.35rem;
  }

  .card_header h2 {
    font-size: 1rem;
  }

  .card_header img {
    min-height: 9rem;
  }
}
</style>
<!-- Statisk sökprototyp baserad på projektets ProgramView. -->
<template>
  <div class="search-view uu-seal-bg">
    
    <div class="container breadcrumbs">Uppsala universitet / Utbildning / Kurser och program</div>
  
    <div class="container page-layout">
      <aside class="side-menu" aria-label="Sidomeny">
        <ul>
          <li class="active menu-heading">Utbildning <span class="menu-arrow">⌃</span></li>
          <li class="subitem">Kurser och program</li>
          <li class="subitem">Ämnesområden</li>
          <li class="subitem">Bostad och ekonomi</li>
          <li class="subitem">Uppsala eller Visby?</li>
          <li class="subitem">Studentliv</li>
          <li class="subitem">Anmälan och antagning</li>
          <li class="subitem">Utbildning för yrkesverksamma</li>
          <li class="subitem">Forskarutbildning</li>
          <li class="subitem">Kontakt</li>
          <li class="menu-heading">Forskning<span class="menu-arrow">⌄</span></li>
          <li class="menu-heading">Samverkan och innovation<span class="menu-arrow">⌄</span></li>
          <li class="menu-heading">Om universitetet<span class="menu-arrow">⌄</span></li>
          <li class="menu-heading">Kontakt och organisation<span class="menu-arrow">⌄</span></li>
        </ul>
      </aside>
  
      <main class="search-content">
        <h1>{{ uiLabels.coursesPrograms }}</h1>
        <p class="intro">{{ uiLabels.findYourEducation }}</p>
        <form class="search-form" @submit.prevent>
          <input type="search" aria-label="Ange sökord">
            <button class="search-button">
              {{ uiLabels.search }}
          </button>
        </form>
        
        <div class="program-column">
          <ProgramOverviewMall
            v-for="(item, kod) in allPrograms"
            :key="kod"
            :program="item"
            @click="$router.push(`/program/${kod}`)"/>
        </div>

        <section class="search">
          <div class="filter-container">
            <button type="button" class="filter-button" v-for="filter in filters" :key="filter">{{ filter }}<span class="arrow"></span></button>
            <button type="button" class="more-filters" @click="showMoreFilters = !showMoreFilters" :aria-expanded="showMoreFilters">{{ showMoreFilters ? 'Visa färre filter' : 'Visa fler filter' }}<span class="arrow" :class="{ up: showMoreFilters }"></span></button>
            <template v-if="showMoreFilters"><button type="button" class="filter-button" v-for="filter in extraFilters" :key="filter">{{ filter }}<span class="arrow"></span></button></template>
          </div>
        </section>

        <div class="additional-links"><p class="call-to-action">Sök kursplan och litteraturlista <span>→</span></p><p class="call-to-action">Sök utbildningsplan och studieplan <span>→</span></p></div>

        <p class="last-updated">Senast uppdaterad: 9 september 2026</p>
      </main>
    </div>
  
    <footer>
      <div class="container">
        <div class="footer-grid">
          <div><h3>Kontakt</h3><p>Uppsala universitet<br>Box 256, 751 05 Uppsala</p></div>
          <div><h3>Besök oss</h3><p>Universitetsområdet<br>Institutioner och enheter<br>Museer och trädgårdar</p></div>
          <div><h3>Genvägar</h3><p>Press<br>Lediga jobb<br>Organisation</p></div>
        </div>
        <div class="notice">Statisk studieprototyp baserad på universitetets informationsstruktur. Inte universitetets officiella webbplats.</div>
      </div>
    </footer>
  </div>
</template>

<script>
import CardsDataSv from '../../server/data/program_card_sv.json'
import CardsDataEn from '../../server/data/program_card_en.json'
import ProgramOverviewMall from '../components/ProgramOverviewMall.vue'
import { uiLabels, lang } from '@/language.js';

export default {
    name: "ProgramListView",

    components: {
        ProgramOverviewMall
    },

    data() {
        return {
            showMoreFilters: false,

            filters: ["Kurs eller program", "Termin", "Campus eller distans", "Nivå"],

            extraFilters: ["Plats", "Undervisningsspråk", "Studietakt", "Undervisningstid", "Period", "Fakultet", "Institution"],

            lang,
            uiLabels,
        };
    },

    computed: {
        allPrograms() {
            return this.lang === "sv" ? CardsDataSv : CardsDataEn;
        }
    },
};
</script>

<style scoped>
/* Grundinställningar – typografiska värden och färger från det bifogade UU-designsystemet 8.0.1. */
.search-view {
  --text: var(--uu-dark-gray);
  --muted: var(--uu-gray);
  --line: var(--uu-light-gray);
  --surface: var(--uu-light-gray);
  background: var(--uu-white);
  color: var(--text);
  min-height: 100vh;
  width: 100%;
  max-width: none;
  min-width: 0;
  font-family: var(--uu-font);
  font-size: 1rem;
  font-weight: 400;
  line-height: 1.5;
  margin: 0;
  text-align: left;
  position: relative;
  isolation: isolate;
}

.search-view, .search-view * { box-sizing: border-box; }
h1, h2, h3 { line-height: 1.5; color: var(--text); font-weight: 500; }
h1 { font-size: 2rem; margin: 0 0 .75rem; padding-bottom: .25rem; letter-spacing: .025rem; }
h2 { font-size: 1.6rem; margin: 0 0 .5rem; }
h3 { font-size: 1.3rem; margin: 2rem 0 .5rem; }
p { margin: 0 0 15px; }
ul { padding-left: 26px; }
/* Vue/Vite kan ha en global #app med maxbredd och padding.
   Begränsa ändringen till den route där denna vy visas. */
:global(#app:has(.search-view)) {
  width: 100%;
  max-width: none;
  padding: 0;
  display: block;
}
:global(body:has(.search-view)) {
  display: block;
  margin: 0;
}

/* Brytpunkter från originalets responsiva grid. */
.container { width: 100%; max-width: 100%; margin: 0 auto; padding: 0 12px; }
@media (min-width: 576px) { .container { max-width: 540px; } }
@media (min-width: 768px) { .container { max-width: 720px; } }
@media (min-width: 992px) { .container { max-width: 960px; } }
@media (min-width: 1200px) { .container { max-width: 1140px; } }
@media (min-width: 1400px) { .container { max-width: 1320px; } }

/* Sidhuvud */
.top-bar { background: var(--uu-gray); color: var(--uu-white); font-size: 13px; }
.top-bar .container { display: flex; padding-left: 12px; align-items: center; gap: 0; }
.top-bar span { display: block; padding: 5px 16px; }
.top-bar .current-site { background: var(--uu-white); color: var(--uu-gray); }
.header-inner { min-height: 130px; display: flex; align-items: center; justify-content: space-between; padding: 0 12px; }
.brand { display: flex; flex-direction: column; align-items: center; text-align: center; gap: 5px; }
.brand-symbol {
  width: 43px; height: 43px; display: grid; place-items: center;
  font: 20px Georgia, serif; color: #a63c3c; border: 1px solid #a63c3c;
}
.brand strong { display: block; font: 12px/1.1 Georgia, serif; color: #333; }
.brand small { font-size: 9px; color: var(--muted); }
.header-options { display: flex; gap: 30px; font-size: 15px; letter-spacing: .2px; }
.breadcrumbs { font-size: 13px; padding: 12px 12px 23px; color: #555; }

/* Sidomeny och programhuvud */
/* 3/12 kolumner för sidomenyn och 9/12 för huvudinnehållet.
   24 px mellanrum motsvarar originalets Bootstrap-gutter. */
.page-layout { display: grid; grid-template-columns: minmax(0, calc(25% - 18px)) minmax(0, 1fr); gap: 24px; align-items: start; }
.page-layout > main { width: 100%; max-width: none; min-width: 0; margin: 0; }
.search-view > header, .search-view > footer { width: 100%; max-width: none; margin-inline: 0; }
.side-menu { border-top: 1px solid var(--line); }
.side-menu ul, .contents ul { list-style: none; padding: 0; margin: 0; }
.side-menu li { border-bottom: 1px solid var(--line); min-height: 48px; padding: 12px; font-size: 14px; }
.side-menu .subitem { padding-left: 32px; }
.side-menu .active { background: var(--surface); font-weight: bold; }
.side-menu .menu-heading { position: relative; display: flex; align-items: center; justify-content: space-between; padding-right: 60px; }
.menu-arrow { position: absolute; right: 0; top: 0; bottom: 0; width: 50px; display: grid; place-items: center; border-left: 1px solid var(--line); color: var(--uu-black); font-size: 18px; background: var(--uu-white); }
.credits { font-size: 1.5rem; font-weight: normal; color: var(--muted); white-space: nowrap; }
.hero-image { width: 100%; aspect-ratio: 2.334; display: block; object-fit: cover; background: var(--uu-light-gray); }
.intro { border-top: 1px solid var(--line); border-bottom: 1px solid var(--line); padding: 20px 8px; margin: 20px 0 30px; font-size: 1.3rem; line-height: 1.5; }

/* Textkolumn + innehållsförteckning */
/* Originalets inre Sitevision-grid: 8/12 + 4/12 kolumner. */
.content-layout { display: grid; grid-template-columns: minmax(0, 66.0819%) minmax(0, 1fr); gap: 1.7544%; align-items: start; }
.program-content { min-width: 0; }
.program-section { margin: 0 0 32px; }
.program-section li { padding-bottom: 4px; }
.contents { padding: 0 0 0 0; position: sticky; top: 1rem; }
.contents h2 { font-size: 1.1rem; font-weight: 500; margin: 4px 0 14px; }
.contents li { padding: 12px 16px 12px 22px; font-size: 13px; border-left: 3px solid transparent; }
.contents li:first-child { border-left-color: var(--uu-gray); }

/* Anmälan – helt statiska flikar */
.admission-tabs { display: flex; gap: 0; align-items: flex-end; }
.admission-tabs span { display: block; padding: 11px 19px; background: var(--surface); border: 1px solid var(--line); border-radius: 5px 5px 0 0; }
.admission-tabs .selected { color: var(--uu-black); background: var(--uu-white); border-bottom-color: var(--uu-white); position: relative; z-index: 1; }
.admission-box { margin-top: -1px; border: 1px solid var(--line); padding: 18px 19px; }
.static-row { display: flex; gap: 14px; align-items: center; padding: 12px 18px; background: var(--surface); border: 1px solid var(--line); }
.static-row .arrow { color: var(--uu-black); font-size: 18px; font-weight: bold; }
.plan-row { font-size: 22px; justify-content: space-between; margin-bottom: 12px; }

/* Statistik, kontakt och sidfot */
.stats { display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); background: var(--uu-white); border: 1px solid var(--line); padding: 18px 5px; text-align: center; gap: 4px; }
.stat strong { font-size: 21px; display: block; color: #333; }
.stat small { color: var(--muted); line-height: 1.25; display: block; }
.contact-card { background: var(--uu-light-gray); padding: 20px; border: 1px solid var(--line); }
.extra-cards { display: grid; grid-template-columns: 1fr 1fr; gap: 18px; margin: 24px 0 48px; }
.extra-cards article { background: var(--uu-light-gray); border: 1px solid var(--line); padding: 20px; }
.extra-cards h3 { margin-top: 0; }
footer { background: var(--uu-light-gray); border-top: 1px solid var(--uu-gray); color: var(--uu-black); padding: 34px 0; margin-top: 32px; }
.footer-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 32px; }
footer h3 { margin-top: 0; }
footer p { font-size: 14px; }
.notice { margin-top: 24px; padding-top: 16px; border-top: 1px solid var(--uu-light-gray); font-size: 12px; }

/* Responsiv layout */
@media (max-width: 991px) {
  .page-layout { display: block; }
  .side-menu { display: none; }
}
@media (max-width: 767px) {
  .content-layout { grid-template-columns: 1fr; gap: 20px; }
  .contents { position: static; grid-row: 1; border-bottom: 1px solid var(--line); padding-bottom: 16px; }
  .contents ul { columns: 2; }
}
@media (max-width: 650px) {
  .header-inner { min-height: 100px; }
  .header-options { gap: 12px; font-size: 12px; }
  .top-bar .container { padding: 0; }
  .top-bar span { padding: 5px 8px; }
  h1 { font-size: 25px; }
  h2 { font-size: 21px; }
  .credits { font-size: 18px; }
  .intro { font-size: 16px; }
  .extra-cards, .footer-grid { grid-template-columns: 1fr; }
  .stats { grid-template-columns: repeat(3, 1fr); gap: 16px; }
}


/* Sökvy – lokala tillägg */
.call-to-action{color:#0555a4;margin:0 0 1rem;text-decoration:underline;cursor:pointer;width:fit-content;}
.call-to-action span{display:inline-block;margin-left:.5rem;font-size:1.3rem;line-height:1; text-decoration:none;}
.search{margin:1.5rem 0;}
.search-form{display:flex;flex-direction:row;}
.search-form input{
  background-image: url(data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0idXRmLTgiPz4NCjwhLS0gR2VuZXJhdG9yOiBBZG9iZSBJbGx1c3RyYXRvciAyMS4xLjAsIFNWRyBFeHBvcnQgUGx1Zy1JbiAuIFNWRyBWZXJzaW9uOiA2LjAwIEJ1aWxkIDApICAtLT4NCjxzdmcgdmVyc2lvbj0iMS4xIiBpZD0iTGFnZXJfMSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIiB4bWxuczp4bGluaz0iaHR0cDovL3d3dy53My5vcmcvMTk5OS94bGluayIgeD0iMHB4IiB5PSIwcHgiDQoJIHZpZXdCb3g9IjAgMCAyNCAyNCIgc3R5bGU9ImVuYWJsZS1iYWNrZ3JvdW5kOm5ldyAwIDAgMjQgMjQ7IiB4bWw6c3BhY2U9InByZXNlcnZlIj4NCjxzdHlsZSB0eXBlPSJ0ZXh0L2NzcyI+DQoJLnN0MHtmaWxsOiNDQ0NDQ0M7fQ0KCS5zdDF7ZmlsbDpub25lO30NCjwvc3R5bGU+DQo8cGF0aCBjbGFzcz0ic3QwIiBkPSJNMTUuNSwxNGgtMC44bC0wLjMtMC4zYzEtMS4xLDEuNi0yLjYsMS42LTQuMkMxNiw1LjksMTMuMSwzLDkuNSwzUzMsNS45LDMsOS41UzUuOSwxNiw5LjUsMTYNCgljMS42LDAsMy4xLTAuNiw0LjItMS42bDAuMywwLjN2MC44bDUsNWwxLjUtMS41TDE1LjUsMTR6IE05LjUsMTRDNywxNCw1LDEyLDUsOS41UzcsNSw5LjUsNVMxNCw3LDE0LDkuNVMxMiwxNCw5LjUsMTR6Ii8+DQo8cGF0aCBjbGFzcz0ic3QxIiBkPSJNMCwwaDI0djI0SDBWMHoiLz4NCjwvc3ZnPg0K);
  background-position: left 0.5em center;
  background-repeat: no-repeat;
  background-size: 2em;
  flex-grow: 1;
  padding: 0.8rem 1.25rem 0.8rem 2.75rem;
  width: 100%;
  background-color: var(--uu-white);
  border:1px solid var(--uu-light-gray);border-radius:0;min-width:0;width:auto;color:var(--text);line-height:1.5;
}
.search-form input:focus {
    outline: 0.125rem solid var(--uu-black);
    outline-offset: -2px;
    border-radius: 0.25rem 0 0 0.25rem;
}
.search-button{background:var(--uu-dark-gray);color:var(--uu-white);border:1px solid var(--uu-black);border-radius:0 4px 4px 0;padding:.45rem .8rem;letter-spacing:.05em;text-transform:uppercase;margin-left:-.2rem;z-index:2;}
.filter-container{display:grid;gap:.25em;grid-template-columns:repeat(2,minmax(0,1fr));grid-auto-flow:dense;margin:1.25rem 0;}
@media(min-width:768px){.filter-container{grid-template-columns:repeat(5,minmax(0,1fr));}}
.filter-button,.more-filters{display:flex;align-items:center;justify-content:center;gap:.5rem;padding:.45rem .8rem;font-size:1rem;line-height:1.5;letter-spacing:.05em;border:3px solid var(--uu-light-gray);border-radius:4px;text-align:center;background:var(--uu-light-gray);color:var(--uu-black);min-width:0;overflow-wrap:anywhere;}
.more-filters{background:transparent;border-color:transparent;color:var(--text);}
.filter-button:hover,.more-filters:hover,.search-button:hover{background:var(--uu-gray);border-color:var(--uu-gray);color:var(--uu-white);}
.additional-links{margin-top:1.5rem;}
.last-updated{border-top:1px solid var(--uu-light-gray);margin:3em 0 0;padding:2em 0 0;text-align:center;font-size:.875rem;}

.search-content .intro { border: 0; padding: 0; margin: 0 0 1rem; font-size: 1rem; }
.search-content button, .search-content input { font: inherit; }
.search-content button { cursor: pointer; }
.search-content .arrow { display:inline-block; width:9px; height:9px; flex-shrink:0; border-bottom:2px solid currentColor; border-right:2px solid currentColor; transform:rotate(45deg); margin-bottom:5px; }
.search-content .arrow.up { transform:rotate(225deg); margin-bottom:-4px; }
.search-content { padding-bottom: 24px; }

</style>

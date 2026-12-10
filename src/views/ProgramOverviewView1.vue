<template>
  <div class="uu-page">
    <div class="top-bar"><div class="container top-bar-content"><span class="active">uu.se</span><span>Student</span><span>Medarbetare</span><span>Alumn</span></div></div>
    <header class="header"><div class="container header-content">
      <img class="uu-logo" src="https://www.uu.se/images/18.17dda5f1791cdbd287d9b55/1622452923523/uu-logo-red.svg" alt="Uppsala universitet">
      <div class="header-buttons">
        <button type="button"><svg viewBox="0 0 24 24"><path d="M3 9h4l5-4v14l-5-4H3z M16 8a6 6 0 0 1 0 8M19 5a10 10 0 0 1 0 14"/></svg>Lyssna</button>
        <button type="button"><svg viewBox="0 0 24 24"><circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/></svg>Sök</button>
        <button type="button"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><ellipse cx="12" cy="12" rx="4" ry="10"/><path d="M2 12h20M4 6h16M4 18h16"/></svg>English</button>
        <button type="button"><svg viewBox="0 0 24 24"><path d="M3 5h18M3 12h18M3 19h18"/></svg>Meny</button>
      </div>
    </div></header>
    <div class="container breadcrumb"><span>Uppsala universitet</span><span class="breadcrumb-arrow">›</span><span>Utbildning</span><span class="breadcrumb-arrow">›</span><span>Kurser och program</span></div>
    <div class="container page-layout">
      <aside class="sidebar"><nav>
        <div class="nav-heading">Utbildning<span class="arrow up"></span></div>
        <ul class="sub-navigation"><li v-for="item in educationMenu" :key="item" :class="{ selected: item === 'Kurser och program' }">{{ item }}</li></ul>
        <div v-for="item in mainMenu" :key="item" class="nav-heading">{{ item }}<span class="arrow"></span></div>
      </nav></aside>
      <main class="main-content">
        <h1>Kurser och program</h1>
        <p class="intro">Hitta din utbildning! Sök bland våra kurser och program.</p>
        <p class="call-to-action">Datum för anmälan <span>→</span></p>
        <section class="search">
          <form class="search-form" @submit.prevent><input type="search" aria-label="Ange sökord"><button class="search-button">Sök</button></form>
          <div class="filter-container">
            <button type="button" class="filter-button" v-for="filter in filters" :key="filter">{{ filter }}<span class="arrow"></span></button>
            <button type="button" class="more-filters" @click="showMoreFilters = !showMoreFilters" :aria-expanded="showMoreFilters">{{ showMoreFilters ? 'Visa färre filter' : 'Visa fler filter' }}<span class="arrow" :class="{ up: showMoreFilters }"></span></button>
            <template v-if="showMoreFilters"><button type="button" class="filter-button" v-for="filter in extraFilters" :key="filter">{{ filter }}<span class="arrow"></span></button></template>
          </div>
        </section>

        <div class="additional-links"><p class="call-to-action">Sök kursplan och litteraturlista <span>→</span></p><p class="call-to-action">Sök utbildningsplan och studieplan <span>→</span></p></div>






<div class = "program-kolumn">
  <ProgramOverviewMall
    v-for = "(item, kod) in allPrograms"
    :key = "kod"
    :program = "item"
    />
</div>






        <p class="last-updated">Senast uppdaterad: 9 september 2026</p>
      </main>
    </div>
    <footer class="footer">
      <div class="container footer-columns">
        <section><h2>Kontakt</h2><p>Telefon:</p><p class="footer-link">018-471 00 00 (växel)</p><p class="footer-link contact-link">Kontakta universitetet</p></section>
        <section><h2>Besök oss</h2><p class="footer-link">Institutioner och enheter</p><p class="footer-link">Universitetsområdet</p><p class="footer-link">Museer och trädgårdar</p><p class="footer-link spaced">Karta över Uppsala universitet</p><p class="footer-link spaced">Wifi för besökare</p></section>
        <section><h2>Genvägar</h2><p class="footer-link" v-for="item in footerLinks" :key="item">{{ item }}</p></section>
      </div>
      <div class="container social-media"><p>Följ Uppsala universitet på</p><div class="social-icons"><span>f</span><span>◎</span><span>▶</span><span>in</span></div></div>
      <div class="container footer-information">
        <div><span>© Uppsala universitet</span><span>Telefon: 018-471 00 00</span><span>Box 256, 751 05 Uppsala</span></div>
        <div><span>Organisationsnummer: 202100-2932</span><span>Momsregistreringsnummer: SE202100293201</span><span>PIC: 999985029</span><span class="footer-link">Registrator</span><span class="footer-link">Om webbplatsen</span><span class="footer-link">Hantera kakor</span><span class="footer-link">Dataskyddspolicy</span></div>
        <div>Sidansvarig: <span class="footer-link">utbildningsinfo@uu.se</span></div>
      </div>
    </footer>
  </div>
</template>

<script>

import CardsData from '../../server/data/program_card_sv.json'
import ProgramOverviewMall from '../components/ProgramOverviewMall.vue'

export default {
  name: "ProgramListView",
  components: { 
    ProgramOverviewMall
},
  data() {
    return {
      allPrograms: CardsData,
      showMoreFilters: false,
      educationMenu: ["Kurser och program", "Ämnesområden", "Bostad och ekonomi", "Uppsala eller Visby?", "Studentliv", "Anmälan och antagning", "Utbildning för yrkesverksamma", "Forskarutbildning", "Kontakt"],
      mainMenu: ["Forskning", "Samverkan och innovation", "Om universitetet", "Kontakt och organisation"],
      filters: ["Kurs eller program", "Termin", "Campus eller distans", "Nivå"],
      extraFilters: ["Plats", "Undervisningsspråk", "Studietakt", "Undervisningstid", "Period", "Fakultet", "Institution"],
      footerLinks: ["Rektor Anders Hagfeldt", "Universitetsbutiken", "Press", "Lediga jobb", "Mål och regler", "Stöd Uppsala universitet", "Aktuella upphandlingar", "Visselblåsarfunktion"]
    };
  }
};
</script>

<style scoped>
@font-face {
    font-family: "WorkSans";
    font-display: swap;
    font-weight: 700;
    font-style: normal;
    src: url("https://www.uu.se/download/18.fede666191fac2412611874/1726721640381/WorkSans-SemiBold.woff2") format("woff2");
}
@font-face {
    font-family: "WorkSans";
    font-display: swap;
    font-weight: 400;
    font-style: italic;
    src: url("https://www.uu.se/download/18.fede666191fac2412611875/1726721651144/WorkSans-Italic.woff2") format("woff2");
}
@font-face {
    font-family: "WorkSans";
    font-display: swap;
    font-weight: 500;
    font-style: normal;
    src: url("https://www.uu.se/download/18.fede666191fac2412611873/1726721630025/WorkSans-Medium.woff2") format("woff2");
}
@font-face {
    font-family: "WorkSans";
    font-display: swap;
    font-weight: 400;
    font-style: normal;
    src: url("https://www.uu.se/download/18.fede666191fac2412611872/1726721621291/WorkSans-Regular.woff2") format("woff2");
}

/* Adapted from UU Designsystem release 8.0.1 and SiteVision. */
.uu-page { --uu-red:#990000; --uu-blue:#0555a4; --color-text:#4b4b4b; --color-grey:#e5e5e5; --color-grey-light:#f2f2f2; --color-border:#dfdfdf; --color-button:#333; --bs-body-bg:#fff; font-family:WorkSans,"Work Sans",sans-serif; font-size:16px; line-height:1.5; color:var(--color-text); background:#fff; min-height:100vh; display:flex; flex-direction:column; }
.uu-page *, .uu-page *::before,.uu-page *::after {box-sizing:border-box;}
.container {width:100%;margin-inline:auto;padding-inline:.75rem;}
@media(min-width:576px){.container{max-width:540px}}
@media(min-width:768px){.container{max-width:720px}}
@media(min-width:992px){.container{max-width:960px}}
@media(min-width:1200px){.container{max-width:1140px}}
@media(min-width:1400px){.container{max-width:1320px}}
button,input {font:inherit;color:inherit;}
button {cursor:pointer;}
.top-bar {background:#595959;color:#fff;}
.top-bar-content {display:flex;align-items:stretch;}
.top-bar span {padding:.45rem .8rem;font-size:.875rem;cursor:pointer;}
.top-bar span.active {background:#fff;color:#4b4b4b;}
.header {background:#fff;border-bottom:1px solid var(--color-border);}
.header-content {display:flex;align-items:center;justify-content:space-between;}
.uu-logo {width:120px;height:120px;object-fit:contain;display:block;margin-left:-1rem;}
.header-buttons {display:flex;align-items:center;justify-content:flex-end;gap:0;}
.header-buttons button {display:flex;align-items:center;gap:.45rem;background:transparent;border:3px solid transparent;border-radius:4px;padding:.45rem .8rem;font-size:1rem;letter-spacing:.05em;}
.header-buttons button:hover{background:#595959;color:white;}
.header-buttons svg {width:24px;height:24px;fill:none;stroke:currentColor;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round;}
.breadcrumb {display:flex;align-items:center;gap:.5rem;font-size:.875rem;padding-top:1.25rem;padding-bottom:.75rem;}
.breadcrumb span:not(:last-child):not(.breadcrumb-arrow){text-decoration:underline;}
.breadcrumb-arrow{color:#6c757d;}
.page-layout {display:grid;grid-template-columns:25% 75%;align-items:start;flex:1 0 auto;}
.sidebar {min-width:0;padding-right:.75rem;}
.sidebar nav {margin-left:-.75rem;}
.nav-heading {display:flex;align-items:center;justify-content:space-between;gap:.5rem;border-bottom:1px solid var(--color-border);padding:.75rem;cursor:pointer;}
.nav-heading .arrow {margin-right:.5rem;}
.sub-navigation{list-style:none;padding:0;margin:0;}
.sub-navigation li{padding:.75rem .75rem .75rem 2rem;border-bottom:1px solid var(--color-border);cursor:pointer;}
.sub-navigation li.selected{background:#f2f2f2;font-weight:700;}
.nav-heading:hover,.sub-navigation li:hover{background:#f2f2f2;}
.arrow{display:inline-block;width:9px;height:9px;flex-shrink:0;border-bottom:2px solid currentColor;border-right:2px solid currentColor;transform:rotate(45deg);margin-bottom:5px;}
.arrow.up{transform:rotate(225deg);margin-bottom:-4px;}
.main-content{min-width:0;padding-left:.75rem;}
.main-content h1 {font-family:inherit;font-weight:500;font-size:2rem;line-height:1.5;margin:0 0 1rem;color:var(--color-text);}
.intro{font-size:1rem;line-height:1.5;margin:0 0 1rem;}
.call-to-action{color:var(--uu-blue);margin:0 0 1rem;text-decoration:underline;cursor:pointer;width:fit-content;}
.call-to-action span{display:inline-block;margin-left:.5rem;font-size:1.3rem;line-height:1; text-decoration:none;}
.search{margin:1.5rem 0;}
.search-form{display:flex;flex-direction:row;}
.search-form input{background-image: url(data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0idXRmLTgiPz4NCjwhLS0gR2VuZXJhdG9yOiBBZG9iZSBJbGx1c3RyYXRvciAyMS4xLjAsIFNWRyBFeHBvcnQgUGx1Zy1JbiAuIFNWRyBWZXJzaW9uOiA2LjAwIEJ1aWxkIDApICAtLT4NCjxzdmcgdmVyc2lvbj0iMS4xIiBpZD0iTGFnZXJfMSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIiB4bWxuczp4bGluaz0iaHR0cDovL3d3dy53My5vcmcvMTk5OS94bGluayIgeD0iMHB4IiB5PSIwcHgiDQoJIHZpZXdCb3g9IjAgMCAyNCAyNCIgc3R5bGU9ImVuYWJsZS1iYWNrZ3JvdW5kOm5ldyAwIDAgMjQgMjQ7IiB4bWw6c3BhY2U9InByZXNlcnZlIj4NCjxzdHlsZSB0eXBlPSJ0ZXh0L2NzcyI+DQoJLnN0MHtmaWxsOiNDQ0NDQ0M7fQ0KCS5zdDF7ZmlsbDpub25lO30NCjwvc3R5bGU+DQo8cGF0aCBjbGFzcz0ic3QwIiBkPSJNMTUuNSwxNGgtMC44bC0wLjMtMC4zYzEtMS4xLDEuNi0yLjYsMS42LTQuMkMxNiw1LjksMTMuMSwzLDkuNSwzUzMsNS45LDMsOS41UzUuOSwxNiw5LjUsMTYNCgljMS42LDAsMy4xLTAuNiw0LjItMS42bDAuMywwLjN2MC44bDUsNWwxLjUtMS41TDE1LjUsMTR6IE05LjUsMTRDNywxNCw1LDEyLDUsOS41UzcsNSw5LjUsNVMxNCw3LDE0LDkuNVMxMiwxNCw5LjUsMTR6Ii8+DQo8cGF0aCBjbGFzcz0ic3QxIiBkPSJNMCwwaDI0djI0SDBWMHoiLz4NCjwvc3ZnPg0K);
  background-position: left 0.5em center;
  background-repeat: no-repeat;
  background-size: 2em;
  flex-grow: 1;
  padding: 0.8rem 1.25rem 0.8rem 2.75rem;
  width: 100%; 
border:1px solid #999;border-radius:0;min-width:0;width:auto;color:var(--color-text);line-height:1.5;}
.search-button{background:#333;color:#fff;border:1px solid #333;border-radius:0 4px 4px 0;padding:.45rem .8rem;letter-spacing:.05em;text-transform:uppercase;margin-left:-.2rem;z-index:2;}
.filter-container{display:grid;gap:.25em;grid-template-columns:repeat(2,minmax(0,1fr));grid-auto-flow:dense;margin:1.25rem 0;}
@media(min-width:768px){.filter-container{grid-template-columns:repeat(5,minmax(0,1fr));}}
.filter-button,.more-filters{display:flex;align-items:center;justify-content:center;gap:.5rem;padding:.45rem .8rem;font-size:1rem;line-height:1.5;letter-spacing:.05em;border:3px solid #e5e5e5;border-radius:4px;text-align:center;background:#e5e5e5;color:#333;min-width:0;overflow-wrap:anywhere;}
.more-filters{background:transparent;border-color:transparent;color:var(--color-text);}
.filter-button:hover,.more-filters:hover,.search-button:hover{background:#595959;border-color:#595959;color:#fff;}
.additional-links{margin-top:1.5rem;}
.last-updated{border-top:1px solid #e5e5e5;margin:3em 0 0;padding:2em 0 0;text-align:center;font-size:.875rem;}
.footer{position:relative;overflow:hidden;background:rgba(229,229,229,.5);border-top:2px solid #e5e5e5;margin-top:3em;padding:2em 0;isolation:isolate;}
.footer::before{content:"";position:absolute;right:0;bottom:0;width:318.75px;height:481.5px;max-width:90%;background:url("https://www.uu.se/images/18.156c215f1a115aa53e1101ac/1791708916283/gray+alpha_sigill.svg") top left / contain no-repeat;z-index:-1;pointer-events:none;}
.footer-columns{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:1.5rem;}
.footer h2{font-size:1.6rem;font-weight:500;line-height:1.5;margin:0 0 .5rem;}
.footer p{margin:0 0 .25rem;}
.footer-link{text-decoration:underline;cursor:pointer;}
.footer p.spaced,.footer p.contact-link{margin-top:1.5rem;}
.social-media{margin-top:2rem;}
.social-icons{display:flex;gap:.75rem;margin-top:.75rem;}
.social-icons span{width:34px;height:34px;border-radius:50%;display:grid;place-items:center;background:#595959;color:white;font-weight:700;}
.footer-information{border-top:1px solid #e5e5e5;margin-top:3em;padding-top:2em;font-size:.875rem;}
.footer-information>div{display:flex;flex-wrap:wrap;gap:.5rem 1rem;margin-bottom:.5rem;}
@media(max-width:991px){.sidebar{display:none}.page-layout{grid-template-columns:1fr}.main-content{padding:0}.uu-logo{margin-left:-.8rem}}
@media(max-width:767px){.header-buttons button{font-size:0;gap:0;padding:.45rem .6rem}.uu-logo{width:100px;height:100px}.footer-columns{grid-template-columns:1fr}.footer{padding-bottom:4.5em}}
@media(max-width:575px){.top-bar span{padding:.4rem .5rem;font-size:.75rem}.breadcrumb{flex-wrap:wrap}.main-content h1{font-size:2rem}}
</style>

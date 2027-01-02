<template>
    <div class="barDiagram">
        <header>
            <h1>{{ uiLabels.subjects }}</h1>

            <div v-if="program.availableProfiles && program.availableProfiles.length > 0" class="profile-selector">

                <label for="profile">{{ uiLabels.selectProfile }}</label>

                <div class="uu-dropdown">
                    <button id="profile" type="button" class="uu-dropdown-button" v-bind:aria-expanded="dropdownOpen" v-on:click="dropdownOpen = !dropdownOpen">
                        <span>{{ selectedProfileName }}</span>
                        <span>▾</span>
                    </button>

                    <ul v-if="dropdownOpen" class="uu-dropdown-menu">
                        <li v-on:click="selectProfile('')">
                            {{ uiLabels.commonCourses }}
                        </li>

                        <li v-for="profile in program.availableProfiles" v-bind:key="profile.value" v-on:click="selectProfile(profile.value)">
                            {{ profile.name }}
                        </li>
                    </ul>
                </div>
            </div>
        </header>

        <div class="chartContainer" v-if="program.subjects && program.subjects.length">
            <div v-for="(subject, index) in program.subjects" :key="subject.name" class="bar">
                
                <span class="barValue">{{ getPercentage(subject.totalHP) }} %</span>

                <div class="barTrack">
                    <div class="barFill" :style="{'--bar-size': getBarHeight(subject.totalHP), //--bar-size egen variabel för höjden för att kunna lägga staplarna ned i programcardview
                        backgroundColor: getBarColor(subject.colorKey)
                    }">
                        <div class="tooltip">
                            <strong>{{ subject.name }} {{ subject.totalHP }} hp</strong>
                                <ul v-if="getCoursesForSubject(subject.name).length > 0">
                                    <li v-for="course in getVisibleCourses(subject.name)" :key="course.code">
                                        <a :href="`https://www.uu.se/utbildning/kurs?query=${course.code}`"
                                            target="_blank"
                                            rel="noopener norefferer"
                                            class="courseLink"
                                        >
                                            {{ course.courseTitle }} {{ course.hp }} hp  
                                        </a>
                                    </li>
                                </ul>
                            <span 
                                v-if="getCoursesForSubject(subject.name).length > 10"
                                class="showMore"
                                @click.stop="toggleCourses(subject.name)"
                            >
                                {{ expandedSubjects[subject.name] ? 'Visa mindre ▴' : 'Visa mer ▾' }}
                            </span>
                        </div>
                    </div>
                </div>

                <span class="barLabel">{{ index + 1 }}</span>

            </div>
        </div>
        <div class="legend">
            <div v-for="(subject, index) in program.subjects" :key="subject.name" class="legendItem">

                <span class="legendColor" :style="{ backgroundColor: getBarColor(subject.colorKey) }">
                    {{ index + 1 }}
                </span>

                <span>{{ subject.name }}</span>

            </div>
        </div>
    </div>
</template>

<script>
import { uiLabels } from '@/language.js';

export default {
    name: 'BarDiagram',
    emits: ['profile-changed'],
    props: {
        program: {          //tar emot från BarDiagram i template DiagramView
            type: Object,
            required: true
        }
    },

    data() {
        return{
            uiLabels,
            expandedSubjects: {},
            dropdownOpen: false
        }
    },

    computed: {
        maxHP() {
            if (!this.program.subjects || this.program.subjects.length === 0) return 0;
            return Math.max(...this.program.subjects.map(s => s.totalHP));
        },

        totalProgramHP() {
            if (this.program.id && this.program.id.endsWith('2Y')) return 300;
            return 180;
        },
        selectedProfileName() {
            const profile = this.program.availableProfiles?.find(p => p.value === this.program.selectedProfile
            );
            return profile ? profile.name : this.uiLabels.commonCourses;
        },
    },
    
    methods: {
        getBarHeight(hp) {
        if (this.maxHP === 0) return 0;
        return (hp/this.maxHP)*100 + '%';
        },
        getBarColor(subjectName) {
            const subjectColor = {
                'fysik': '#FDFD96',
                'teknik': '#F4DF4E',
                'system i teknik och samhälle': '#6E757C',
                'datavetenskap': '#E06D75',
                'matematik': '#A2D2FF',
                'idéhistoria': '#B5D8F2',
                'företagsekonomi': '#96C5E8',
                'ekonomisk historia': '#7EB4DE',
                'dataanalys': '#D85F68',
                'förnybar elproduktion': '#98D8C8',
                'kulturgeografi': '#7A8189',
                'energiteknik': '#A5DFD1',
                'bildanalys och maskininlärning': '#D0555E',
                'inbyggda system': '#FAF47F',
                'elektroteknik': '#F4B6C2',
                'biologi': '#B5E6BA',
                'geovetenskap': '#D2B48C',
                'kemi': '#5B8C6E',
                'industriell ekonomi': '#F4A261',
                'industriell teknik': '#ECD43B',
                'kvantteknologi': '#CEB017',
                'examensarbete': '#8FA8C8',
                'thesis project': '#8FA8C8',
                'kandidatarbete': '#6B88B0',
                'bachelor project': '#6B88B0',
                'valbara kurser': '#525860',
                'elective courses': '#525860'
            };

            const normalizedName = subjectName.toLowerCase().trim();
            return subjectColor[normalizedName] || '#d3d3d3';
        },

        getCoursesForSubject(subjectName) {
            if (!this.program || !this.program.courses) return [];
            return this.program.courses.filter(c => c.name === subjectName);
        },

        getPercentage(hp) {
            if (this.totalProgramHP === 0) return 0;
            return Math.round((hp / this.totalProgramHP) * 100)
        },
        toggleCourses(subjectName) {
            this.expandedSubjects[subjectName] = !this.expandedSubjects[subjectName];
        },

        getVisibleCourses(subjectName) {
            const courses = this.getCoursesForSubject(subjectName);

        if (this.expandedSubjects[subjectName]) {
            return courses;
        }

        return courses.slice(0, 10);
        },

        selectProfile(profile) {
            this.$emit('profile-changed', profile);
            this.dropdownOpen = false;
        },
    }
}
</script>

<style scoped>
.uu-dropdown {
    font-size: 0.9rem;
    z-index: 3;
}

.uu-dropdown-button {
    font-size: 0.9rem;
}

.uu-dropdown-button span:first-child {
    min-width: 0;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
}

.uu-dropdown-button span:last-child {
    flex-shrink: 0;
}

.barDiagram header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding-inline: 2rem;
    gap: 1rem;
    margin-top: 2rem;
    flex-shrink: 0;
}

.barDiagram h1 {
    margin: 0;
}

.profile-selector {
    display: flex;
    flex-direction: column;
    gap: 0.3rem;
    width: 20rem;
}

.chartContainer {
    display: flex;
    align-items: flex-end;
    gap: 0.4rem;
    height: 18rem;
    padding: 1rem 2rem 1rem 2rem;
}

.bar {
    display: flex;
    flex-direction: column;
    align-items: center;
    flex: 1;
    height: 100%;
}

.barFill {
    position: relative;
    width: 100%;
    height: var(--bar-size);
    border-radius: 0.5rem 0.5rem 0 0;
    transition: height 0.4s ease;
    transition: 0.25s
}

.barFill:hover {
    transform: scale(1.04);
    box-shadow: 0 1rem 3rem rgba(0, 0, 0, 0.5);
    cursor: pointer;
    z-index: 1;
}

.tooltip {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%);
    background-color: #222;
    color: #fff;
    padding: 0.6rem 0.8rem;
    border-radius: 0.4rem;
    font-size: 0.75rem;
    width: max-content;
    white-space: nowrap;
    box-shadow: 0 4px 12px rgba(0,0,0,0.25);
    z-index: 2;
    opacity: 0;
    visibility: hidden;
    transition: opacity 0.2s ease;
    transition: transform 0.2s ease;
}

.barFill:hover .tooltip {
    opacity: 1;
    visibility: visible;
}

.tooltip ul {
    margin: 0.3rem 0 0 0;
    padding-left: 1rem;
    text-align: left;
}

.barValue {
    font-size: 0.8rem;
    font-weight: bold;
    margin-bottom: 0.5rem;
}

.barTrack {
    width: 100%;
    flex-grow: 1;
    display: flex;
    align-items: flex-end;
}

.barLabel {
    margin-top: 0.5rem;
    font-size: 0.8rem;
    font-weight: bold;
    text-align: center;
}

.courseLink {
    color: #fff;
    text-decoration: none;
    display: block;
    padding: 0.15rem 0;
}

.courseLink:hover {
    text-decoration: underline;
    color: #a2d2ff
}

.showMore {
    display: block;
    margin-top: 0.5rem;
    color: #a2d2ff;
    cursor: pointer;
    text-align: center;
}

.showMore:hover {
    text-decoration: underline;
}

.legend {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 0.6rem 1rem;
    padding-inline: 2rem;
}

.legendItem {
    display: flex;
    align-items: flex-start;
    text-align: left;
    gap: 0.5rem;
    font-size: 0.8rem;
}

.legendColor {
    width: 1.3rem;
    height: 1.3rem;
    border-radius: 2px;
    flex-shrink: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    font-weight: bold;
    font-size: 0.8rem;
}
</style>
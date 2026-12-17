<template>
    <div class="barDiagram">
        <header>
            <h1>{{uiLabels.subjects}}</h1>
        </header>

        <div class="chartContainer" v-if="program.subjects && program.subjects.length">
            <div v-for="subject in program.subjects" :key="subject.name" class="bar">
                
                <span class="barValue">{{ getPercentage(subject.totalHP) }} %</span>

                <div class="barTrack">
                    <div class="barFill" :style="{height: getBarHeight(subject.totalHP),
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

                <span class="barLabel">{{ subject.name }}</span>

            </div>
        </div>
    </div>
</template>

<script>
import { uiLabels } from '@/language.js';

export default {
    name: 'BarDiagram',
    props: {
        program: {          //tar emot från BarDiagram i template DiagramView
            type: Object,
            required: true
        }
    },

    data() {
        return{
            uiLabels,
            expandedSubjects: {}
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
        }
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
    }
}
</script>

<style scoped>
.chartContainer {
    display: flex;
    align-items: flex-end;
    gap: 0.4rem;
    height: 25rem;
    padding: 2rem;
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
    border-radius: 0.5rem 0.5rem 0 0;
    transition: height 0.4s ease;
    transition: 0.25s
}

.barFill:hover {
    transform: scale(1.04);
    box-shadow: 0 1rem 3rem rgba(0, 0, 0, 0.5);
    cursor: pointer;
    z-index: 20;
}

.tooltip {
    position: absolute;
    top: 50%;
    left: 100%;
    transform: translateY(-50%);
    background-color: #222;
    color: #fff;
    padding: 0.6rem 0.8rem;
    border-radius: 0.4rem;
    font-size: 0.75rem;
    width: max-content;
    white-space: nowrap;
    box-shadow: 0 4px 12px rgba(0,0,0,0.25);
    z-index: 10;
    opacity: 0;
    visibility: hidden;
    transition: opacity 0.2s ease;
    transition: transform 0.2s ease;
}

.barFill:hover .tooltip {
    opacity: 1;
    visibility: visible;
    transform: translateX(-50%) translateY(4px);
}

.bar:nth-child(n+6) .tooltip {
    left: auto;
    right: 100%;
}

.bar:nth-child(n+6) .barFill:hover .tooltip {
    transform: translateY(-50%) translateX(-4px);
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
    margin-top: 1.4rem;
    font-size: 0.8rem;
    text-align: center;
    word-break: break-word;
    height: 2rem;
    transform: rotate(-45deg);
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

</style>
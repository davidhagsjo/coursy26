<template>
    <div class="diagramView">
        <div v-if="availableProfiles.length > 0" class="profile-selector">
            <label for="profile">Välj inriktning:</label>
            <select id="profile" v-model="selectedProfile">
                <option value="">Endast gemensamma kurser</option>
                <option
                    v-for="profile in availableProfiles"
                    :key="profile"
                    :value="profile"
                >
                    {{ profile }}
                </option>
            </select>
        </div>
        <BarDiagram v-bind:program="selectedProgram"/>
    </div>
</template>

<script>
import BarDiagram from '../components/BarDiagram.vue'
import allStudieplaner from '../../server/data/all_studieplaner.json'
import courseNames from '../../server/data/course_names_sv.json'
import { uiLabels, lang } from '@/language.js';

export default {
    name: 'DiagramView',
    components: {
        BarDiagram
    },
    props: {
        programId: {
            type: String,
            required: true
        }
    },

    data() {
        return {
            selectedProfile: '',
            uiLabels,
            lang,
        }
    },

    watch: {
        selectedProgramID() {
            this.selectedProfile = '';
        }
    },

    computed: {
        selectedProgramID() {
            return (this.programID || '').toUpperCase();
        },

        availableProfiles() {
            const profiles = new Set();

            Object.values(allStudieplaner).forEach(info => {
                const programInfo = (info.in_programs ||[]).find(p => p.program === this.selectedProgramID);
                if (programInfo && Array.isArray(programInfo['semester-period'])) {
                    programInfo['semester-period'].forEach(sp => {
                        if (sp.profile) {
                            profiles.add(sp.profile);
                        }
                    });
                }
            });

            return Array.from(profiles).sort();
        },

        selectedProgram() {
            const courses = Object.entries(allStudieplaner)
                .map(([code, info]) => {
                    const programInfo = (info.in_programs || []).find(p => p.program === this.selectedProgramID);
                    if (!programInfo) return null;

                    const periods = programInfo['semester-period'] || [];

                    const isCommonCourse = periods.length === 0 || periods.some(sp => !sp.profile || sp.profile.trim() === '');

                    let matchingProfilePeriods = [];

                    if (this.selectedProfile) {
                        matchingProfilePeriods = periods.filter(sp => sp.profile === this.selectedProfile);
                    } else {
                        matchingProfilePeriods = [];
                    }

                    //kollar om det är gemensam kurs eller om kursen ingår i inriktning
                    if (!isCommonCourse && matchingProfilePeriods.length === 0) {
                        return null;
                    }

                    let relevantPeriods = [];

                    if (matchingProfilePeriods.length > 0) {
                        relevantPeriods = matchingProfilePeriods;
                    } else {
                        relevantPeriods = periods.filter(sp => !sp.profile || sp.profile.trim() === '');
                    }

                    //kollar valbara (mandatory false)
                    let isElective = false;

                    if (programInfo.mandatory === false) {
                        isElective = true;
                    } else if (relevantPeriods.length > 0) {
                        let allAreElective = true;

                        for (const sp of relevantPeriods) {
                            if (sp.courseType !== 'elective') {
                                allAreElective = false;
                                break;
                            }
                        }
                        if (allAreElective) {
                            isElective = true;
                        }
                    }

                    let courseName = '';

                    if (isElective) {
                        if (matchingProfilePeriods.length > 0) {
                            courseName = 'Kurser inom inriktning ' + this.selectedProfile +'';
                        } else {
                            return null;
                        }
                    } else {
                        const cleanedClassification = info.classifications?.[0]?.replace(/\s+[A-Z0-9]{3}$/i, '');
                        courseName = cleanedClassification || info.name || code;
                    }

                    return {
                        code,
                        name: courseName,
                        courseTitle: courseNames[code]?.[0] || info.name || code,
                        hp: info.credits
                    };
                })
                .filter(Boolean);

            const courseSummary = courses.reduce((acc, course) => {
                acc[course.name] = (acc[course.name] || 0) + course.hp;
                return acc;
            }, {});

            const isBachelor = this.selectedProgramID.endsWith('1Y');
            const targetHP = isBachelor ? 180 : 300;

            if (this.selectedProgramID.endsWith('2Y')) {
                courseSummary['Examensarbete'] = 30;
            }

            courseSummary['Kandidatarbete'] = 15;

            const totalCalculatedHP = Object.values(courseSummary).reduce((sum, hp) => sum + hp, 0);
            const remainingHP = targetHP - totalCalculatedHP;

            if (remainingHP > 0) {
                courseSummary['Valbara kurser'] = remainingHP;
            }

            const subjects = Object.entries(courseSummary).map(([name, totalHP]) => ({
                name,
                totalHP
            })).sort((a, b) => {
                if (a.name === 'Valbara kurser') return 1;
                if (b.name === 'Valbara kurser') return -1;
                return b.totalHP - a.totalHP;
            });

            return {
                id: this.selectedProgramID,
                courses,
                subjects
            }
        }
    }
}
</script>
<style scoped>
.diagramView {
    display: flex;
    flex-direction: column;
    flex: 1;
    min-height: 0;
    width: 100%;
}

.profile-selector {
    display: flex;
    align-items: center;
    gap: 1rem;
    margin-bottom: 0.5rem;
    flex-shrink: 0;
}
</style>
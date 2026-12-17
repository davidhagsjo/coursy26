<template>
    <div class="diagramView">
        <div v-if="availableProfiles.length > 0" class="profile-selector">
            <label for="profile">{{ uiLabels.selectProfile }}</label>
            <select id="profile" v-model="selectedProfile">
                <option value="">{{ uiLabels.commonCourses }}</option>
                <option
                    v-for="profile in availableProfiles"
                    :key="profile"
                    :value="profile"
                >
                    {{ getProfileName(profile) }}
                </option>
            </select>
        </div>
        <BarDiagram v-bind:program="selectedProgram"/>
    </div>
</template>

<script>
import BarDiagram from '../components/BarDiagram.vue'
import classificationsSv from '../../server/data/all_studieplaner.json'
import classificationsEn from '../../server/data/classifications-profiles_en.json'
import courseNamesSv from '../../server/data/course_names_sv.json'
import courseNamesEn from '../../server/data/course_names_en.json'
import { lang, uiLabels } from '@/language.js';

export default {
    name: 'DiagramView',
    components: {
        BarDiagram
    },
    props: {
        programId: {
            type: String,
            required: false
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
            const idFromProp = this.programId;
            const idFromRoute = this.$route && this.$route.params ? this.$route.params.id : '';
            return (idFromProp || idFromRoute || '').toUpperCase();
        },

        availableProfiles() {
            const profiles = new Set();

            Object.values(classificationsSv).forEach(info => {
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
            const courses = Object.entries(classificationsSv)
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

                    if (!isCommonCourse && matchingProfilePeriods.length === 0) {
                        return null;
                    }

                    let relevantPeriods = [];

                    if (matchingProfilePeriods.length > 0) {
                        relevantPeriods = matchingProfilePeriods;
                    } else {
                        relevantPeriods = periods.filter(sp => !sp.profile || sp.profile.trim() === '');
                    }
                    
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

                    let subjectName = '';
                    let colorKey = '';

                    if (isElective) {
                        if (matchingProfilePeriods.length > 0) {
                            colorKey = 'Kurser inom inriktning' + this.selectedProfile;

                            if (this.lang === 'en') {
                                const translatedProfile = classificationsEn.profiles[this.selectedProfile] || this.selectedProfile;
                                subjectName = this.uiLabels.coursesInProfile +' '+ translatedProfile;
                            } else {
                                subjectName = this.uiLabels.coursesInProfile +' '+ this.selectedProfile;
                            }
                        } else {
                            return null;
                        }
                    } else {
                        const cleanedClassification = info.classifications?.[0]?.replace(/\s+[A-Z0-9]{3}$/i, '');
                        colorKey = cleanedClassification || info.name || code;

                        if (this.lang === 'en') {
                            if (cleanedClassification && classificationsEn.classifications[cleanedClassification]) {
                                subjectName = classificationsEn.classifications[cleanedClassification];
                            } else {
                                subjectName = colorKey;
                            }
                        } else {
                            subjectName = colorKey;
                        }
                    }

                    let title = '';

                    if (this.lang == 'en') {
                        if (courseNamesEn[code]) {
                            title = courseNamesEn[code][0];
                        } else {
                            title = info.name || code;
                        }
                    } else {
                        if (courseNamesSv[code]) {
                            title = courseNamesSv[code][0];
                        } else {
                            title = info.name || code;
                        }
                    }

                    return {
                        code,
                        colorKey: colorKey,
                        name: subjectName,
                        courseTitle: title,
                        hp: info.credits
                    };
                })
                .filter(Boolean);

            const courseSummary = courses.reduce((acc, course) => {
                if (!acc[course.name]) {
                    acc[course.name] = {
                        totalHP: 0,
                        colorKey: course.colorKey
                    };
                }
                acc[course.name].totalHP += course.hp;
                return acc;
            }, {});

            const isBachelor = this.selectedProgramID.endsWith('1Y');
            let targetHP = 300;
            if (isBachelor) {
                targetHP = 180;
            }

            if (this.selectedProgramID.endsWith('2Y')) {
                courseSummary[this.uiLabels.thesisProject] = {
                    totalHP: 30,
                    colorKey: 'Examensarbete'
                };
            }

            courseSummary[this.uiLabels.bachelorProject] = {
                totalHP: 15,
                colorKey: 'Kandidatarbete'
            }

            const totalCalculatedHP = Object.values(courseSummary).reduce((sum, item) => sum + item.totalHP, 0);
            const remainingHP = targetHP - totalCalculatedHP;

            if (remainingHP > 0) {
                courseSummary[this.uiLabels.electiveCourses] = {
                    totalHP: remainingHP,
                    colorKey: 'Valbara kurser'
                }
            }

            const subjects = Object.entries(courseSummary).map(([name, data]) => ({
                name: name,
                totalHP: data.totalHP,
                colorKey: data.colorKey
            })).sort((a, b) => {
                if (a.colorKey === 'Valbara kurser') return 1;
                if (b.colorKey === 'Valbara kurser') return -1;
                return b.totalHP - a.totalHP;
            });

            return {
                id: this.selectedProgramID,
                courses,
                subjects
            }
        }
    },

    methods: {
        getProfileName(profile) {
            if (this.lang === 'en') {
                if (classificationsEn.profiles[profile]) {
                    return classificationsEn.profiles[profile]
                }
            }
            return profile;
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
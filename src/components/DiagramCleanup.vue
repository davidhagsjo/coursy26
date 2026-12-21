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
import {lang, uiLabels} from '@/language.js';

export default {
    name: 'DiagramCleanup',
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
            const finalId = (idFromProp || idFromRoute || '').toUpperCase();

            console.log("Mottaget program-ID", finalId);
            return finalId
        },

        availableProfiles() {
            const profiles = new Set();

            for (const info of Object.values(classificationsSv)) {
                const programInfo = (info.in_programs || []).find(p => p.program === this.selectedProgramID);
                if (!programInfo) continue;

                const periods = programInfo['semester-period'] || [];
                for (const sp of periods) {
                    if (sp.profile) {
                        profiles.add(sp.profile);
                    }
                }
            }
            return Array.from(profiles).sort();
        },

        selectedProgram() {
            const courses = Object.entries(classificationsSv)
            .map(([code, info]) => this.mapCourse(code, info)).filter(Boolean);

            const subjects = this.buildSubjects(courses);

            return {
                id: this.selectedProgramID,
                courses,
                subjects
            };
        }
    },

    methods: {
        getProfileName(profile) {
            if (this.lang === 'en' && classificationsEn.profiles[profile]) {
                return classificationsEn.profiles[profile];
            }
            return profile;
        },

        getCourseTitle(code, courseName) {
            if (this.lang === 'en' && courseNamesEn[code]) {
                return courseNamesEn[code][0];
            }
            if (courseNamesSv[code]) {
                return courseNamesSv[code][0];
            }
            return courseName || code;
        },

        getSubjectInfo(code, info, isProfileCourse) {
            if(isProfileCourse) {
                return {
                    colorKey: 'Kurser inom inriktning ' + this.selectedProfile,
                    name: this.uiLabels.coursesInProfile + ' ' + this.getProfileName(this.selectedProfile)
                };
            }

            let subjectName = '';
            if (info.classifications) {
                subjectName = info.classifications[0];
            }

            let colorKey = subjectName.replace(/\s+[A-Z0-9]{3}$/i, '');
            if (!colorKey) {
                colorKey = info.name || code;
            }

            let name = '';
            if (this.lang === 'en' && classificationsEn.classifications[colorKey]) {
                name = classificationsEn.classifications[colorKey];
            } else {
                name = colorKey;
            }

            return {colorKey, name};
        },

        mapCourse(code, info) {
            const programInfo = (info.in_programs || []).find(p => p.program === this.selectedProgramID);
            if (!programInfo) return null;

            const periods = programInfo['semester-period'] || [];
            const inSelectedProfile = this.selectedProfile && periods.some(sp => sp.profile === this.selectedProfile);
            const isCommon = periods.length === 0 || periods.some(sp => !sp.profile);

            if (!isCommon && !inSelectedProfile) return null;

            const isElective = programInfo.mandatory === false;
            if (isElective && !inSelectedProfile) return null;

            const subject = this.getSubjectInfo(code, info, isElective && inSelectedProfile);

            return {
                code,
                colorKey: subject.colorKey,
                name: subject.name,
                courseTitle: this.getCourseTitle(code, info.name),
                hp: info.credits
            };
        },

        buildSubjects(courses) {
            const summary = {};

            for (const course of courses) {
                if (!summary[course.name]) {
                    summary[course.name] = {totalHP: 0, colorKey: course.colorKey};
                }
                summary[course.name].totalHP += course.hp;
            }

            if (this.selectedProgramID.endsWith('2Y')) {
                summary[this.uiLabels.thesisProject] = {totalHP: 30, colorKey: 'Examensarbete'}
            }
            summary[this.uiLabels.bachelorProject] = {totalHP: 15, colorKey: 'Kandidatarbete'}

            let targetHP = 300;
            if (this.selectedProgramID.endsWith('1Y')) {
                targetHP = 180;
            }

            const totalHP = Object.values(summary).reduce((sum, item) => sum + item.totalHP, 0);

            const remainingHP = targetHP - totalHP;

            if(remainingHP > 0) {
                summary[this.uiLabels.electiveCourses] = { totalHP: remainingHP, colorKey: 'Valbara kurser'};
            }

            return Object.entries(summary)
                .map(([name, data]) => ({name, totalHP: data.totalHP, colorKey: data.colorKey}))
                .sort((a, b) => {
                    if (a.colorKey === 'Valbara kurser') return 1;
                    if (b.colorKey === 'Valbara kurser') return -1;
                    return b.totalHP - a.totalHP;
                });
        }
    }
}
</script>
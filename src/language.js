import { ref } from 'vue';
import io from 'socket.io-client';

const socket = io("localhost:3000");

export const uiLabels = ref({});
export const lang = ref(localStorage.getItem("lang") || "en");

socket.on("uiLabels", labels => uiLabels.value = labels);

socket.emit("getUILabels", lang.value);

export function switchLanguage() {
    lang.value = lang.value === "en" ? "sv" : "en";
    localStorage.setItem("lang", lang.value);
    socket.emit("getUILabels", lang.value);
}
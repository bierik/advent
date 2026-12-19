<template>
  <img
    src="~/assets/images/header-background.png"
    class="fixed top-0 z-50 pointer-events-none"
  />

  <div
    class="pt-40 pb-10 text-white flex items-center flex-col gap-4 font-[Quicksand] px-4 select-none"
  >
    <span class="text-4xl">
      {{ useDateFormat(now, "DD.MM.YYYY") }}
    </span>

    <span v-if="isChristmasDay" class="text-md">
      Schöni Wiehnachte mini Muus ❤️
    </span>

    <span
      v-else-if="hasChallenge"
      ref="challengeText"
      class="text-md"
      @click="handleChallengeClick"
    >
      {{ challengeText }}
    </span>
    <input v-if="debug" v-model="nowBindValue" type="date" />
    <button v-if="debug" @click="state = null">reset</button>
  </div>

  <div class="grid grid-cols-2 gap-4 px-4 pb-20 select-none">
    <Door
      v-for="(day, index) in days"
      :key="index"
      :day="index + 1"
      :challenge="day.challenge"
      :challenge-text="day.challengeText"
      :now="now"
      :present="day.present"
    />
  </div>
  <Snowfall />
</template>

<script setup>
import {
  useNow,
  useDateFormat,
  useNetwork,
  useBattery,
  useDocumentVisibility,
  useSwipe,
  useWindowScroll,
  usePreferredLanguages,
  onLongPress,
  usePreferredDark,
  useUrlSearchParams,
  useStorage,
  useFileDialog,
} from "@vueuse/core";

import useOnCopy from "@/composables/useOnCopy";

const challengeTextRef = useTemplateRef("challengeText");
const { isOnline } = useNetwork();
const { charging } = useBattery();
const visibility = useDocumentVisibility();
const { isSwiping, direction, lengthX } = useSwipe(challengeTextRef);
const copied = useOnCopy();
const { arrivedState } = useWindowScroll();
const languages = usePreferredLanguages();
const longPressed = shallowRef(false);
const isDark = usePreferredDark();
const { debug } = useUrlSearchParams();
const state = useStorage();
const { files, open: openFileDialog } = useFileDialog();

onLongPress(challengeTextRef, () => (longPressed.value = true), {
  delay: 10000,
});

const now = debug ? ref(new Date()) : useNow({ interval: 1000 });
const nowBindValue = computed({
  get: () => useDateFormat(now.value, "YYYY-MM-DD").value,
  set: (v) => (now.value = new Date(v + "T00:00:00")),
});

const isChristmasDay = computed(() => {
  const date = now.value;
  return (
    date.getDate() === 24 &&
    date.getMonth() === 11 &&
    date.getFullYear() === 2026
  );
});

const uploadedFileNames = computed(() => {
  return Array.from(files.value || [])
    .map((f) => f.name)
    .map((f) => f.split(".")[0]);
});

const hasCorrectUploadedFile = computed(() =>
  uploadedFileNames.value.includes("lieblieb"),
);

function handleChallengeClick() {
  if (challengeIdentifier.value === "love") {
    openFileDialog({ multiple: false });
  }
}

const days = [
  {
    challenge: () => !isOnline.value,
    challengeText: "Hüt isch irgendwie dr Empfang nid so guet.",
    present:
      "I ha kört du hesch mega gärn Troche(n)blüemli. Gang doch mau dert ga luege wo dr Jose nie würd häre cho.",
  },
  {
    present:
      "I ha no öppis angers schöns ufem Zibelemärit für di gfunde. I dänke i ha o chli fröid dranne.",
  },
  {
    challenge: () => charging.value,
    challengeText: "Ahh, hüt füeli mi so usbrönnt u energielos.",
    present:
      "I finges sooo sooo schöön wie du duesch hägle. Es macht richtig fröid weni di gse.",
  },
  {
    present:
      "I möcht di gärn zunere Pizza vom A'Amico ilade. Bruch das eifach aus Guetschin,",
  },
  {
    present: "I gumpe über mi Schatte u mir gö ines Reisebüro für schöni Ferie",
  },
  {
    challenge: () => {
      return visibility.value === "hidden";
    },
    challengeText: "Gang doch mau öppis angers ga luege u chum wider.",
    present: "Hüt dueni mau so richtig dis Rüggi pickle.",
  },
  {
    challenge: () =>
      isSwiping.value && direction.value === "left" && lengthX.value >= 200,
    challengeText: "Hüt brucheni gloub e Striichuiheit.",
    present: "I möcht dir gärn e umfangriichi Fuessesmassage schänke.",
  },
  {
    present: "Viiu viiu Spass bim Schnöiggele Müsli",
  },
  {
    present: "I bringe mau nachem Dungeon es Hans im Glücki mit",
  },
  {
    challenge: () => copied.value,
    challengeText: "Nid immer ds Rad nöi erfinde. Me cha o mau sache übernä.",
    present:
      "I möcht mir dir zäme wider mau e Escape Room mache, so wie mir üs hei glert kenne u liebe.",
  },
  {
    present: "I möchti gärn dr Güeziteig bistüüre.",
  },
  {
    present: "Sehr gärn möchti mit dir im Rägewäud es zwöits unvergässlechs Erläbnis ha.",
  },
  {
    challenge: () => arrivedState.bottom,
    challengeText: "Hee, nid ga spienzle.",
    present: "Du heschder vo mir es Panda Främsi verdient.",
  },
  {
    present: "Sehr gärn möchti di ufenes Cinnamon Bun und es Käfeli ilade.",
  },
  {
    present: "Ab hüt schänki dir SICHER keis Ching",
  },
  {
    challenge: () => languages.value.includes("is"),
    challengeText:
      "Soo schöön gsi ds Islandi. Aber d lüt rede dert chli komisch.",
    present: "Hie öppis für di Lieblingslade.",
  },
  {
    present: "Hockemer mau zäme u luege fürnes Läptöpli für (es Framewörkli vilech?)",
  },
  {
    present: "Dasde nid immer uf mi agwise bisch wede es Främsi bruchsch.",
  },
  {
    challenge: () => longPressed.value,
    challengeText: "Irgendwie bini so verspannt. Es Massagi wär mega lieb.",
    present: "Apropos verspannt, wie wärs mitere Massage.",
  },
  {
    challenge: () => isDark.value,
    challengeText: "Ahhh ahhh, dr Laser!!",
    present: "Wüu du ja dr Laser so gärn hesch, würdi gärn mit dir chli id Sunne use. I würd mi de drum kümmere dasmer öppis kuuls chöi mache im Schneei.",
  },
  {
    present: "Du hesch bi mir es Zmorge im Becki ds guet.",
  },
  {
    present: "",
  },
  {
    challenge: () => hasCorrectUploadedFile.value,
    challengeText: "Lieb lieb, Liebesbewiis.",
    identifier: "love",
    present: "",
  },
  {
    present: "",
  },
];

console.assert(days.length === 24);

const todayChallenge = computed(() => days[now.value.getDate() - 1]);
const challengeText = computed(() => todayChallenge.value?.challengeText);
const challengeIdentifier = computed(() => todayChallenge.value?.identifier);
const hasChallenge = computed(() => !!todayChallenge.value?.challenge);
</script>

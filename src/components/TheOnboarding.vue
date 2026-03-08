<script setup>
import { ref } from "vue";

defineProps({
  loaded: Boolean,
});

const showOnboarding = ref(true);

function enterScene() {
  showOnboarding.value = false;
  if (
    AFRAME.utils.device.checkHeadsetConnected() &&
    !AFRAME.utils.device.isMobile()
  ) {
    document.querySelector("a-scene").enterVR();
  }
  document.querySelector("a-scene").emit("enter-scene");
}
</script>

<template>
  <div id="onboarding" v-if="showOnboarding">
    <div>
      <section id="start">
        <h1>The Heist</h1>
        <p v-if="!loaded">loading...</p>
        <p>
          To steal the diamond, walk to and pass the first laser, then beware of
          the moving floor...
        </p>
        <h4>Movement modes support</h4>
        <ul>
          <li>VR/AR – Walk + grab</li>
          <li>
            Desktop – Keyboard for move (WASD or Arrows keys) + Mouse for look
            control & Grab
          </li>
          <!-- <li>
              Mobile – 1x Finger touch to go forward + 2x Fingers touch to go
              backward + Gaze cursor for click
            </li> -->
        </ul>
        <button v-if="loaded" @click="enterScene()">Begin</button>
      </section>
      <div class="licences">
        <section></section>
        <section>
          <h4>Source code</h4>
          <blockquote>
            <a href="https://github.com/Chabloz/a-frame-vite-vue-boilerplate"
              >Github repo</a
            >
          </blockquote>
        </section>
        <dl>
          <dt>
            <i>Included</i>
          </dt>
          <dt><a href="https://skfb.ly/6xH99" target="_blank">Trimsheet</a></dt>
          <dd>
            under
            <a
              href="https://creativecommons.org/licenses/by/4.0/"
              target="_blank"
              >CC BY 4.0</a
            >
          </dd>

          <dt>
            <a href="https://polyhaven.com/a/anti_skid_tiles" target="_blank"
              >Anti skid tiles</a
            >
          </dt>
          <dd>by Amal Kumar</dd>
          <dd>
            under
            <a
              href="https://creativecommons.org/public-domain/cc0/"
              target="_blank"
              >CC0</a
            >
          </dd>

          <dt>
            <a href="https://polyhaven.com/a/metal_grate_rusty" target="_blank"
              >Metal grate rusty</a
            >
          </dt>
          <dd>by Dimitrios Savva & Rob Tuytel</dd>
          <dd>
            under
            <a
              href="https://creativecommons.org/public-domain/cc0/"
              target="_blank"
              >CC0</a
            >
          </dd>

          <dt>
            <a
              href="https://www.fab.com/listings/c9a2e4b8-1400-4cf7-ba7f-57e4588840bd"
              target="_blank"
              >Diamond</a
            >
          </dt>
          <dd>
            by <a href="www.fab.com/sellers/ithappy" target="_blank">ithappy</a>
          </dd>

          <dt>
            <a
              href="https://pixabay.com/music//?utm_source=link-attribution&utm_medium=referral&utm_campaign=music&utm_content=465385"
              target="_blank"
              >Music</a
            >
          </dt>
          <dd>
            by
            <a
              href="https://pixabay.com/users/dpatterson_composer-53889519/?utm_source=link-attribution&utm_medium=referral&utm_campaign=music&utm_content=465385"
              target="_blank"
              >Deane Patterson</a
            >
            from
            <a
              href="https://pixabay.com/music//?utm_source=link-attribution&utm_medium=referral&utm_campaign=music&utm_content=465385"
              target="_blank"
              >Pixabay</a
            >
          </dd>

          <dt>
            <a
              href="https://pixabay.com//?utm_source=link-attribution&utm_medium=referral&utm_campaign=music&utm_content=80493"
              target="_blank"
              >Sound Effect</a
            >
          </dt>
          <dd>
            by
            <a
              href="https://pixabay.com/users/freesound_community-46691455/?utm_source=link-attribution&utm_medium=referral&utm_campaign=music&utm_content=80493"
              target="_blank"
              >freesound_community</a
            >
            from
            <a
              href="https://pixabay.com//?utm_source=link-attribution&utm_medium=referral&utm_campaign=music&utm_content=80493"
              target="_blank"
              >Pixabay</a
            >
          </dd>
        </dl>
      </div>
    </div>
  </div>
</template>

<style scoped>
h1 {
  font-size: 3rem;
}
a {
  color: #eee;
  text-decoration: none;
}
.licences {
  margin: 2rem 0;
  padding-bottom: 1rem;
  font-size: 1rem;
  text-align: left;
}
.licences dt {
  padding-top: 0.75rem;
  font-size: 0.9rem;
  font-weight: bold;
}
.licences dd {
  margin-left: 0;
  font-size: 0.8rem;
}
#start {
  border-radius: 30px;
  border: 4px solid #8a2fc6;
  opacity: 1;
  padding: 4rem;
}
#onboarding {
  position: absolute;
  top: 0;
  left: 0;
  opacity: 0.8;
  background-color: #333;
  color: #ccc;
  width: 100vw;
  height: 100vh;
  padding: 1rem;
  font-family: monospace;
  z-index: 10000;
  overflow: auto;
}
#onboarding > * {
  margin: 0 auto;
  max-width: 50rem;
  width: calc(100vw - 10rem);
  text-align: center;
  border-radius: 0.3rem;
  padding: 1rem;
  font-size: 1.3rem;
}
#onboarding button {
  font-size: 1.3rem;
  padding: 0.5rem 1rem;
  border-radius: 0.3rem;
  background-color: white;
  color: black;
  border: none;
  cursor: pointer;
}

/*   #onboarding li {
  font-size: 1rem;
  text-align: left;
} */
</style>

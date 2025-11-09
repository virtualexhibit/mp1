<template>
  <div class="mapty-app">
    <!-- SIDEBAR -->  

    <div class="sidebar">
      <img src="logo.png" alt="Logo" class="logo" />

      <!-- <div class="custom__btns hidden"> -->
      <CommonButtons
        :item="{ buttons: [recipe.buttons.buttons.find(b => b.text === 'Remove all')] }"
        @resetAll="resetAll"
      />

      <ul class="workouts">
        <!-- <form class="form hidden"> -->
        <form class="form" @submit.prevent="submitForm">
          <div
            v-for="field in recipe.fields"
            :key="field.key"
            class="form__row"
          >
            <label v-if="field.label" class="form__label">
              {{ field.label }}
            </label>

            <!-- Select -->
            <select 
              v-if="field.component === 'select'"
              v-bind="field.directives"
              v-model="formData[field.key]"
            >
              <option
                v-for="opt in field.options"
                :key="opt.value"
                :value="opt.value"
              >
                {{ opt.label }}
              </option>
            </select>

            <!-- TextInput -->
            <TextInput 
              v-else-if="field.component === 'TextInput'"
              :item="field"
              v-model="formData[field.key]"
            />

          
          </div> 
           <CommonButtons
            :item="{ buttons: [recipe.buttons.buttons.find(b => b.text === 'OK')] }"
            @submitForm="submitForm"
          />
        </form>     
       </ul>

       <p class="copyright">
        &copy; Copyright by
        <a
          class="twitter-link"
          target="_blank"
          href="https://twitter.com/jonasschmedtman"
          >Jonas Schmedtmann</a
        >. Use for learning or your portfolio. Don't use to teach. Don't claim
        as your own.
      </p>
    </div>

    <!-- MAP -->
    <div id="map"></div>
  </div>
</template>

<script>
import Leaflet from 'leaflet'
import 'leaflet/dist/leaflet.css'
import { MAPTY_FORM_RECIPE } from './Recipes/rMaptyApp.js'
import CommonButtons from './SubComponents/CommonButtons.vue'
import TextInput from './SubComponents/TextInput.vue'

export default {
  name: 'MaptyApp',
  components: { CommonButtons, TextInput },
  data() {
    return {
      recipe: MAPTY_FORM_RECIPE,
      formData: {},
      map: null,
    }
  },
  mounted() {
    const map = Leaflet.map('map').setView([14.5995, 120.9842], 13)

    Leaflet.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '© OpenStreetMap contributors',
    }).addTo(map)

    Leaflet.marker([14.5995, 120.9842])
      .addTo(map)
      .bindPopup('Hello from Manila! 🇵🇭')

    // Ensure the map renders correctly after sidebar layout applies
    this.$nextTick(() => {
      setTimeout(() => {
        map.invalidateSize()
      }, 100)
    })
  }
}
</script>

<style>
.mapty-app {
  /* formerly :root */
  --color-brand--1: #ffb545;
  --color-brand--2: #00c46a;
  --color-dark--1: #2d3439;
  --color-dark--2: #42484d;
  --color-light--1: #aaa;
  --color-light--2: #ececec;
  --color-light--3: rgb(214, 222, 224);
  --color-red: #c20000;

  display: flex;
  height: 100vh; /* full viewport height */
    width: 100%; /* FULL width */
  overflow: hidden; /* avoid weird scroll gaps */
}

/* SIDEBAR */
.sidebar {
  flex-basis: 35rem;
  background-color: #2d3439;
  padding: 30px 50px 40px;
  display: flex;
  flex-direction: column;
}

#map {
  flex: 1; /* TAKE ALL REMAINING SPACE */
  height: 100%;
  width: 100%;
}

.logo {
  height: 5.2rem;
  align-self: center;
  margin-bottom: 4rem;
}

.workouts {
  list-style: none;
  height: 77vh;
  overflow-y: scroll;
  overflow-x: hidden;
  margin: 0;
  padding: 0%;
}

.workouts::-webkit-scrollbar {
  width: 0;
}

.form {
  background-color: var(--color-dark--2);
  border-radius: 10px;
  padding: 2rem;
  margin-bottom: 2rem;

  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1.2rem 2rem;
  width: 100%;

  transition: all 0.3s ease;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.25);
}

.form__row {
  display: flex;
  flex-direction: column;
}

.form__label {
  color: var(--color-light--2);
  font-size: 1.2rem;
  font-weight: 500;
  margin-bottom: 0.4rem;
  text-transform: capitalize;
  letter-spacing: 0.3px;
}

.form__input {
  width: 100%;
  font: inherit;
  font-size: 1.35rem;
  padding: 0.7rem 1rem;
  border-radius: 8px;
  border: 1px solid transparent;
  background-color: var(--color-dark--1);
  color: var(--color-light--2);
  outline: none;
  transition: all 0.25s ease;
}

/* Subtle placeholder color */
.form__input::placeholder {
  color: var(--color-light--1);
  opacity: 0.8;
}

/* Focus state – glows slightly with brand color */
.form__input:focus {
  background-color: #333a3f;
  border: 1px solid var(--color-brand--1);
  box-shadow: 0 0 4px rgba(255, 181, 69, 0.4);
  color: #fff;
}

/* Compact form hide animation */
.form.hidden {
  transform: translateY(-3rem);
  opacity: 0;
  height: 0;
  padding: 0;
  margin: 0;
  overflow: hidden;
}

select.form__input {
  cursor: pointer;
} 

.custom__btns {
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 1rem;
}

.custom__btn {
  padding: 0.5rem 1rem;
  font: inherit;
  font-size: 1.3rem;
  background-color: var(--color-red);
  color: var(--color-light--2);
  border: none;
  border-radius: 5px;
}

.custom__btns.hidden {
  transform: translateY(-30rem);
  height: 0;
  padding: 0 2.25rem;
  margin-bottom: 0;
  opacity: 0;
}

/* MAP */


/* Responsive */
@media (max-width: 500px) {
  html {
    font-size: 48%;
  }

  .mapty-app {
    flex-direction: column-reverse;
  }

  .sidebar {
    height: 55%;
    flex-basis: auto;
    padding: 1rem;
  }

  .logo {
    margin-bottom: 1rem;
  }
}
</style>

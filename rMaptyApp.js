// src/Recipes/rMaptyApp.js
export const MAPTY_FORM_RECIPE = {
  title: 'Workout Form',
  fields: [
    {
      key: 'type',
      component: 'select',
      label: 'Type',
      options: [
        { value: 'running', label: 'Running' },
        { value: 'cycling', label: 'Cycling' },
      ],
      directives: {
        class: 'form__input form__input--type',
      },
    },
    {
      key: 'distance',
      component: 'TextInput',
      display: { text: 'Distance (km)' },
      directives: {
        class: 'form__input form__input--distance',
        placeholder: 'km',
      },
    },
    {
      key: 'duration',
      component: 'TextInput',
      display: { text: 'Duration (min)' },
      directives: {
        class: 'form__input form__input--duration',
        placeholder: 'min',
      },
    },
    {
      key: 'cadence',
      component: 'TextInput',
      display: { text: 'Cadence (step/min)' },
      directives: {
        class: 'form__input form__input--cadence',
        placeholder: 'step/min',
      },
    },
    {
      key: 'elevation',
      component: 'TextInput',
      display: { text: 'Elev Gain (meters)' },
      directives: {
        class: 'form__input form__input--elevation',
        placeholder: 'meters',
      },
    },
  ],
  
  buttons: {
    buttons: [
      {
        text: 'OK',
        class: 'btn btn-primary',
        event: 'submitForm',
      },
      {
        text: 'Remove all',
        class: 'btn btn-primary ',
        event: 'resetAll',
      },
    ],
  },
}

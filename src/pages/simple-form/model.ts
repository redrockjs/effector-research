import {combine, createEffect, createEvent, createStore, sample} from "effector";

export const nameChanged = createEvent<string>()
export const emailChanged = createEvent<string>()
export const phoneChanged = createEvent<string>()
export const formSubmitted = createEvent()


export const $name = createStore("").on(nameChanged, (_, v) => v)
export const $email = createStore("").on(emailChanged, (_, v) => v)
export const $phone = createStore("").on(phoneChanged, (_, v) => v)

export const $form = combine({
  name: $name,
  email: $email,
  phone: $phone,
});


export const sendFormFx = createEffect(
  async (form: {
    name: string;
    email: string;
    phone: string;
  }) => {
    console.log(form);
  }
);

sample({
  clock: formSubmitted,
  source: {
    form: $form,
    //isValid: $isValid,
  },
  //filter: ({ isValid }) => isValid,
  fn: ({ form }) => form,
  target: sendFormFx,
});
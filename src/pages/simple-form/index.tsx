import s from './style.module.css'
import {useUnit} from "effector-react";
import {Input} from "../../components/ui/input";
import {Button} from "../../components/ui/button";

import {$name, $email, $phone, nameChanged, emailChanged, phoneChanged, formSubmitted} from './model.ts'
import type {SubmitEvent} from "react";

function SimpleForm() {

  const [name, email, phone, setName, setEmail, setPhone, submit] = useUnit([$name, $email, $phone, nameChanged, emailChanged, phoneChanged, formSubmitted])


  const handleSubmit = (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault()
    submit()
  }

  return (
    <main>
      <h2>Simple form</h2>

      <form id="form" className={s.Form} onSubmit={handleSubmit}>
        <Input
          label={'Full name'}
          value={name}
          onChange={(e) => {
            setName(e.target.value)
          }}/>
        <Input
          label={'Email'}
          value={email}
          onChange={(e) => {
            setEmail(e.target.value)
          }}
        />
        <Input
          label={'Phone'}
          value={phone}
          onChange={(e) => {
            setPhone(e.target.value)
          }}
        />
        <Button>Send</Button>
      </form>
    </main>
  )
}

export {SimpleForm};

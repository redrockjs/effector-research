import s from './style.module.css'
import {Input} from "../../components/ui/input";
import {Button} from "../../components/ui/button";

function SimpleForm() {
  return (
    <main>
      <h2>Simple form</h2>

      <form id="form" className={s.Form}>
        <Input label={'Full name'}/>
        <Input label={'Email'}/>
        <Input label={'Phone'}/>
        <Button>Send</Button>
      </form>
    </main>
  )
}

export {SimpleForm};

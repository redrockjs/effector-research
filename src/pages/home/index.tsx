import s from "./style.module.css";
import {Button} from "../../components/ui/button";
import {Input} from "../../components/ui/input";
import {Heading} from "../../components/ui/heading";

function Home() {
  return (
    <main className={s.Root}>
      <h2>Component examples</h2>

      <h1>Heading 1</h1>
      <h2>Heading 2</h2>
      <h3>Heading 3</h3>
      <h4>Heading 4</h4>
      <h5>Heading 5</h5>
      <p>Paragraph - some text</p>

      <Heading as='h1' size={"xl"}>Heading xl</Heading>
      <Heading as='h1' size={"lg"}>Heading lg</Heading>
      <Heading as='h1' size={"md"}>Heading md</Heading>
      <Heading as='h1' size={"sm"}>Heading sm</Heading>
      <Heading as='h1' size={"sm"} variant="gradient">Heading sm + gradient</Heading>
      <Heading as='h1' size={"sm"} variant="muted">Heading sm + muted</Heading>
      <br/>
      <strong>Strong</strong>
      <br/>
      <br/>
      <em>embed</em>
      <ul>
        <li>unnumbered list</li>
        <li>unnumbered list</li>
        <li>unnumbered list</li>
      </ul>

      <ol>
        <li>numbered list</li>
        <li>numbered list</li>
        <li>numbered list</li>
      </ol>

      <Button>Its button</Button>
      <br/>
      <br/>
      <Input type='text' label={"Текст"}/>

    </main>
  )
}

export {Home};

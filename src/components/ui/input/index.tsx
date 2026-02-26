import s from './style.module.css'
import { nanoid } from 'nanoid'
import type {InputHTMLAttributes} from "react";

type InputProps = {
    label: string;
} & InputHTMLAttributes<HTMLInputElement>

function Input({label, ...props}: InputProps) {

    const elementId = 'id-'+nanoid()

    return (
        <div className={s.InputGroup}>
            <input id={elementId} type='text' placeholder=" " required {...props}/>
            <label htmlFor={elementId}>{label}</label>
        </div>
    )
}

export {Input};

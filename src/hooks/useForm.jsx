import { useState } from "react"

const useForm = (inicial) => {
    const [form, setForm] = useState(inicial)
    const [genderSelected, setGenderSelected] = useState(inicial.gender)

    const handleForm = ({ target }) => {
        if(target.type === "radio"){
            setGenderSelected(target.value)
        }
        setForm({
            ...form,
            [target.name]: target.value
        })
    }

    const reset = () => {
        setForm(inicial) 
        setGenderSelected(null)
    }

    return [form, handleForm, genderSelected, reset]
}

export default useForm;
import Input from "./Input"
import Button from "./Button"
import RadioGroup from "./radioGroup"
import useForm from "../hooks/useForm"

const UserForm = ({ submit }) => {
    const [form, handleForm, genderSelected, reset] = useForm({
        name: '',
        lastName: '',
        email: '',
        password: '',
        gender: 'No definido'
    })

    const handleSubmit = (e) => {
        e.preventDefault()
        submit(form)
        reset()
    }

    return (
        <form className="form" onSubmit={handleSubmit}>
            <Input
                label="nombre"
                type="text"
                name="name"
                value={form.name}
                onChange={handleForm}
                placeholder="your Name"
                required />
            <Input
                type="text"
                name="lastName"
                value={form.lastName}
                placeholder="your Name"
                onChange={handleForm}
                required />
            <Input
                type="email"
                name="email"
                value={form.email}
                onChange={handleForm}
                placeholder="your.email@gmail.com"
                required
                autoComplete="username" />
            <Input
                type="password"
                name="password"
                value={form.password}
                onChange={handleForm}
                placeholder="*****"
                required
                autoComplete="current-password" />
            <RadioGroup
                type="radio"
                name="gender"
                onChange={handleForm}
                cheked={genderSelected} />
            <Button>Registrar</Button>
        </form>
    )
}

export default UserForm
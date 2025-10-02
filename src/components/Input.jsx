import './input.css'

const Input = ({...rest}) => {
    return (
        <div className='conteiner-input'>
            <input {...rest} />
        </div>
    )
}

export default Input;
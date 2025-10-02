import './Button.css'

const Button = ({children}) => {
    return (
        <div className='container-button'>
            <button>{children}</button>
        </div>
    )
}

export default Button;
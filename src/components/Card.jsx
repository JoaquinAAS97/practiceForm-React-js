import './Card.css'

const Card = ({children, ...rest}) =>{
    return (
        <div className={rest.className}>
            <h3 className="title">{rest.title}</h3>
            {children}
        </div>
    )
}

export default Card
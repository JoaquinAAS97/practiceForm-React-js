import Input from "./Input"
import genders from "./data/genderList"
import './RadioGroup.css'

const RadioGroup = ({...rest}) => {
    
    return (
        <div className="container">
            {genders.map((gender) => (
                <label
                    className={`content-label ${rest.cheked === gender.value ? "selected": "" }`}
                    onChange={rest.onChange}
                    key={gender.label}>
                    <Input
                        className="gender"
                        value = {gender.value}
                        {...rest}
                    />
                    {gender.icon}
                    {gender.label}
                </label>
            ))}
        </div>
    )
}

export default RadioGroup
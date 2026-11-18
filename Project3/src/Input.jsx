function Input({lable, ...props}) {
    return (
        <>
            <div>
                <label>{lable}</label>
                <input {...props}/>
            </div>
        </>
    )
}


export default Input;
import React from 'react'

function InputField({ name, value, placeholder, onChange }) {
    return (
        <div className="col-md-3">
            <input
                className="form-control"
                name={name}
                value={value}
                placeholder={placeholder}
                onChange={onChange} // Yazı yazılınca Patron'a (App.js) haber ver
                autoComplete="off"
            />
        </div>
    )
}

export default InputField
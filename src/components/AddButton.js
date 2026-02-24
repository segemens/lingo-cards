import React from 'react'

function AddButton({ addCard }) {
    return (
        <div className="col-md-2">
            <button onClick={addCard} className="btn btn-success w-100 fw-bold">
                Ekle +
            </button>
        </div>
    )
}

export default AddButton
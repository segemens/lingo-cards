import React from 'react'
import InputField from './InputField';
import AddButton from './AddButton';

function Input({ newCard, handleInput, addCard }) {
    return (
        <div className="card shadow-sm p-3 mb-5 bg-body-tertiary rounded">
            <div className="row g-2">

                {/* Kelime Input */}
                <InputField
                    name="word"
                    value={newCard.word}
                    placeholder="İngilizce (örn: Car)"
                    onChange={handleInput}
                />

                {/* --- DÜZELTME 2: Eksik Inputlar Eklendi --- */}

                {/* Anlam Input */}
                <InputField
                    name="meaning"
                    value={newCard.meaning}
                    placeholder="Türkçe (örn: Araba)"
                    onChange={handleInput}
                />

                {/* Cümle Input */}
                {/* 3. Input: Cümle (Bunun boyutu col-md-4 olsun diye manuel yazdık veya prop ile çözebilirdik, şimdilik basit tutalım) */}
                <div className="col-md-4">
                    <input
                        className="form-control"
                        name="example"
                        placeholder="Cümle (I drive a car)"
                        value={newCard.example}
                        onChange={handleInput}
                        autoComplete="off"
                    />
                </div>

                <AddButton addCard={addCard} />

            </div>
        </div>
    )
}

export default Input
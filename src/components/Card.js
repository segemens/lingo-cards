import React from 'react'

function Card({card, flipCard, removeCard}) {
  return (
    <div key={card.id} className="col-md-4 mb-4 col-12">
              <div
                className="card text-center h-100 shadow"
                style={{ cursor: "pointer", transition: "0.3s" }}
                onClick={() => flipCard(card.id)}
              >
                <div className="card-body d-flex flex-column justify-content-center align-items-center" style={{ minHeight: "150px" }}>

                  {/* Silme Butonu */}
                  <button
                    className="btn btn-sm btn-outline-danger position-absolute top-0 end-0 m-2"
                    onClick={(e) => {
                      e.stopPropagation();
                      removeCard(card.id);
                    }}
                  >
                    X
                  </button>

                  {/* Ön ve Arka Yüz */}
                  {!card.open ? (
                    <h3 className="card-title fw-bold text-dark">{card.word}</h3>
                  ) : (
                    <div>
                      <h4 className="text-danger fw-bold">{card.meaning}</h4>
                      <p className="text-muted fst-italic mt-2">"{card.example}"</p>
                    </div>
                  )}

                </div>
                <div className="card-footer text-muted" style={{ fontSize: "0.8rem" }}>
                  {card.open ? "Kapatmak İçin Tıkla" : "Anlamı Gör"}
                </div>
              </div>
            </div>
  )
}

export default Card
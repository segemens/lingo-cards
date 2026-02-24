import { useState } from "react";
import Input from "./components/Input";
import InputField from "./components/InputField";
import Card from "./components/Card";

function App() {

  // Kartları Tutan Liste
  const [cards, setCards] = useState([
    {
      id: 1,
      word: "Developer",
      meaning: "Geliştirici",
      example: "I am a web developer.",
      open: false
    }
  ]);

  // Formdaki Verileri Tutan Obje
  const [newCard, setNewCard] = useState({
    word: "",
    meaning: "",
    example: ""
  });

  // Inputlara yazınca State'i günceller
  const handleInput = (e) => {
    setNewCard({ ...newCard, [e.target.name]: e.target.value });
  }

  // --- DÜZELTME 1: addCard fonksiyonu burada başlıyor ---
  const addCard = () => {
    // Eğer kelime veya anlam boşsa işlem yapma
    if (!newCard.word || !newCard.meaning) {
      alert("Lüften Kelimenizi Ekleyniniz!!!");
      return;
    };

    const newInfo = {
      id: Date.now(),
      ...newCard,
      open: false
    };

    // State güncelleme kodları ARTIK FONKSİYONUN İÇİNDE
    setCards([...cards, newInfo]);

    // Formu temizle
    setNewCard({
      word: "",
      meaning: "",
      example: ""
    });
  } // --- addCard fonksiyonu burada bitiyor ---

  // Kartı Silme
  const removeCard = (id) => {
    setCards(cards.filter(k => k.id !== id));
  }

  // Kartı Çevirme
  const flipCard = (id) => {
    setCards(cards.map(k => k.id === id ? { ...k, open: !k.open } : k));
  }

  return (
    <div className="App">
      <div className="container mt-5">
        <h2 className="text-center mb-4 text-primary">My Lingo Cards</h2>

        {/* --- FORM ALANI --- */}
        <Input
          newCard={newCard}
          handleInput={handleInput}
          addCard={addCard}
        />
        

        {/* --- KART LİSTESİ --- */}
        <div className="row">
          {cards.map(card => (
            <Card 
              key={card.id}
              card={card}
              flipCard={flipCard}
              removeCard={removeCard}
            />
          ))}
        </div>

        {cards.length === 0 && (
          <div className="alert alert-warning text-center">
            Henüz kart eklenmemiş. Yeni kart eklemek için yukarıdaki formu kullanın.
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
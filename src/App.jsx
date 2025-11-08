import React, { useState, useEffect } from "react";
import Card from "./components/card";
import "./index.css";

/*
 Simple React app:
 - add cards (city, temp, condition)
 - remove cards
 - vertical cards
 - localStorage persistence
 - pure React + CSS only
*/

export default function App() {
  const [city, setCity] = useState("");
  const [temp, setTemp] = useState("");
  const [condition, setCondition] = useState("");
  const [cards, setCards] = useState(() => {
    try {
      const raw = localStorage.getItem("simple_weather_cards");
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem("simple_weather_cards", JSON.stringify(cards));
    } catch {}
  }, [cards]);

  function addCard() {
    if (!city.trim() || !temp.trim() || !condition.trim()) {
      alert("Please fill City, Temperature and Condition.");
      return;
    }
    const newCard = {
      id: Date.now(),
      city: city.trim(),
      temp: temp.trim(),
      condition: condition.trim(),
    };
    setCards((c) => [newCard, ...c]);
    setCity("");
    setTemp("");
    setCondition("");
  }

  function removeCard(id) {
    setCards((c) => c.filter((x) => x.id !== id));
  }

  function clearAll() {
    if (!cards.length) return;
    if (window.confirm("Clear all cards?")) setCards([]);
  }

  return (
    <div className="app-root">
      <header className="header">
        <div>
          <h1>Weather Cards</h1>
          <p className="subtitle">Weather Forecast</p>
        </div>
        <div className="header-actions">
          <button className="btn small" onClick={() => { setCity(""); setTemp(""); setCondition(""); }}>Reset Form</button>
          <button className="btn small danger" onClick={clearAll}>Clear All</button>
        </div>
      </header>

      <section className="control-panel" aria-label="Add weather card">
        <input
          className="input"
          placeholder="City (e.g., Mumbai)"
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />
        <input
          className="input"
          placeholder="Temperature (°C)"
          value={temp}
          onChange={(e) => setTemp(e.target.value)}
          inputMode="numeric"
        />
        <input
          className="input"
          placeholder="Condition (Sunny / Rain / Cloud)"
          value={condition}
          onChange={(e) => setCondition(e.target.value)}
        />
        <button className="btn add" onClick={addCard}>Add Card</button>
      </section>

      <main className="cards-container" aria-live="polite">
        {cards.length === 0 ? (
          <div className="empty">No cards yet — add one above.</div>
        ) : (
          cards.map((c) => (
            <Card key={c.id} data={c} onRemove={() => removeCard(c.id)} />
          ))
        )}
      </main>

      <footer className="footer"></footer>
    </div>
  );
}

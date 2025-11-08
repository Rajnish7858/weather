import React from "react";
import "./Card.css";

/*
 Card expects:
 - data: { id, city, temp, condition }
 - onRemove: function
*/

function getVariant(condition = "") {
  const c = (condition || "").toLowerCase();
  if (c.includes("rain") || c.includes("drizzle")) return "rain";
  if (c.includes("cloud") || c.includes("overcast")) return "cloud";
  if (c.includes("snow")) return "snow";
  if (c.includes("fog") || c.includes("mist") || c.includes("haze")) return "fog";
  if (c.includes("sun") || c.includes("clear") || c.includes("sunny")) return "sunny";
  return "default";
}

export default function Card({ data, onRemove }) {
  const { city, temp, condition } = data;
  const v = getVariant(condition || "");

  return (
    <article className={`card ${v}`} aria-label={`Weather for ${city}`}>
      <div className="card-top">
        <div className="icon" aria-hidden>
          {v === "sunny" && "☀️"}
          {v === "rain" && "🌧️"}
          {v === "cloud" && "☁️"}
          {v === "snow" && "❄️"}
          {v === "fog" && "🌫️"}
          {v === "default" && "🛰️"}
        </div>

        <div className="title">
          <h3 className="city">{city}</h3>
          <div className="cond">{condition}</div>
        </div>

        <div className="temp">{temp}°C</div>
      </div>

      <div className="card-actions">
        <button className="btn remove" onClick={onRemove}>Remove</button>
      </div>
    </article>
  );
}

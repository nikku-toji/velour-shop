import { useState } from 'react';
import '../styles/AgeGate.css';

export default function AgeGate({ onConfirm }) {
  const [declined, setDeclined] = useState(false);

  if (declined) return (
    <div className="age-gate">
      <div className="age-gate__box">
        <p className="age-gate__sorry">Sorry, you must be 18+ to visit this site.</p>
      </div>
    </div>
  );

  return (
    <div className="age-gate">
      <div className="age-gate__box">
        <div className="age-gate__logo">✦ Velour</div>
        <h1 className="age-gate__title">Adults Only</h1>
        <p className="age-gate__sub">
          This website contains adult content and is intended for individuals aged 18 or older.
          By entering, you confirm that you are at least 18 years of age.
        </p>
        <div className="age-gate__actions">
          <button className="age-gate__enter" onClick={onConfirm}>I am 18 or older — Enter</button>
          <button className="age-gate__leave" onClick={() => setDeclined(true)}>I am under 18 — Leave</button>
        </div>
        <p className="age-gate__legal">
          By entering this site you agree to our <a href="#">Terms of Service</a> and <a href="#">Privacy Policy</a>.
        </p>
      </div>
    </div>
  );
}

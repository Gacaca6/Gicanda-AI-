/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React from 'react';
import './PopUp.css';

interface PopUpProps {
  onClose: () => void;
}

const PopUp: React.FC<PopUpProps> = ({ onClose }) => {
  return (
    <div className="popup-overlay">
      <div className="popup-content">
        <h2>Murakaza neza kuri Gicanda</h2>
        <p>Umusanzu wawe w'ijwi mu Kinyarwanda.</p>
        <p>Kugirango utangire:</p>
        <ol>
          <li><span className="icon">play_circle</span>Kanda Play gutangira kuvuga.</li>
          <li><span className="icon">help</span>Baza ibibazo bitandukanye.</li>
          <li><span className="icon">travel_explore</span>Menya byinshi ku Rwanda.</li>
        </ol>
        <button onClick={onClose}>Tangira</button>
      </div>
    </div>
  );
};

export default PopUp;
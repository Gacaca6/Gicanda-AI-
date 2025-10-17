/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React from 'react';
import './WelcomeScreen.css';
import { useTools, Template } from '../../../lib/state';

const welcomeContent: Record<Template, { title: string; description: string; prompts: string[] }> = {
  'igisubizo-rusange': {
    title: 'Ibisubizo Rusange',
    description: 'Baza ikibazo icyo aricyo cyose mu Kinyarwanda.',
    prompts: [
      "Muraho Gicanda",
      "U Rwanda ruri he?",
      "Amakuru y'uyu munsi ni ayahe?",
    ],
  },
  'serivisi-za-leta': {
    title: 'Serivisi za Leta',
    description: 'Menya amakuru ajyanye na serivisi za leta zitandukanye.',
    prompts: [
      'Nigute nabona Irembo?',
      'Gusaba pasiporo bisaba iki?',
      'Amatora ateganyijwe ryari?',
    ],
  },
  'ubucuruzi-nu-bukerarugendo': {
    title: "Ubucuruzi n'Ubukerarugendo",
    description: "Shakisha amakuru ku bucuruzi n'ibyiza nyaburanga by'u Rwanda.",
    prompts: [
      'Ibirunga biri he?',
      'Hoteli nziza i Kigali ni iyihe?',
      "Isoko ry'imari rihagaze gute?",
    ],
  },
};

const WelcomeScreen: React.FC = () => {
  const { template, setTemplate } = useTools();
  const { title, description, prompts } = welcomeContent[template];
  return (
    <div className="welcome-screen">
      <div className="welcome-content">
        <div className="title-container">
          <span className="welcome-icon">mic</span>
          <div className="title-selector">
            <select value={template} onChange={(e) => setTemplate(e.target.value as Template)} aria-label="Select a template">
              <option value="igisubizo-rusange">Ibisubizo Rusange</option>
              <option value="serivisi-za-leta">Serivisi za Leta</option>
              <option value="ubucuruzi-nu-bukerarugendo">Ubucuruzi n'Ubukerarugendo</option>
            </select>
            <span className="icon">arrow_drop_down</span>
          </div>
        </div>
        <p>{description}</p>
        <div className="example-prompts">
          {prompts.map((prompt, index) => (
            <div key={index} className="prompt">{prompt}</div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default WelcomeScreen;
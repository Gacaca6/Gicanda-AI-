/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import { FunctionCall } from '../state';
import { FunctionResponseScheduling } from '@google/genai';

export const navigationSystemTools: FunctionCall[] = [
  {
    name: 'shakisha_hoteli',
    description: 'Shakisha hoteli mu karere runaka mu Rwanda.',
    parameters: {
      type: 'OBJECT',
      properties: {
        akarere: {
          type: 'STRING',
          description: 'Akarere cyangwa umujyi wo gushakishamo hoteli.',
        },
      },
      required: ['akarere'],
    },
    isEnabled: true,
    scheduling: FunctionResponseScheduling.INTERRUPT,
  },
  {
    name: 'menya_ahantu_nyaburanga',
    description: "Tanga amakuru ku hantu nyaburanga ho gusura mu Rwanda.",
    parameters: {
      type: 'OBJECT',
      properties: {
        ahantu: {
          type: 'STRING',
          description: 'Izina ry\'ahantu nyaburanga, urugero: "Pariki y\\\'Akagera".',
        },
      },
    },
    isEnabled: true,
    scheduling: FunctionResponseScheduling.INTERRUPT,
  },
  {
    name: 'isoko_ry_imari_n_imigabane',
    description: "Tanga amakuru y'isoko ry'imari n'imigabane mu Rwanda.",
    parameters: {
      type: 'OBJECT',
      properties: {},
    },
    isEnabled: true,
    scheduling: FunctionResponseScheduling.INTERRUPT,
  },
];
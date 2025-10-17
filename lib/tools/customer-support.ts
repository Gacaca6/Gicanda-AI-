/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import { FunctionResponseScheduling } from '@google/genai';
import { FunctionCall } from '../state';

export const customerSupportTools: FunctionCall[] = [
  {
    name: 'shakisha_amakuru_kuri_internet',
    description: 'Shakisha amakuru yagutse kuri internet ku ngingo runaka.',
    parameters: {
      type: 'OBJECT',
      properties: {
        ikibazo: {
          type: 'STRING',
          description: 'Ingingo yo gushakisha.',
        },
      },
      required: ['ikibazo'],
    },
    isEnabled: true,
    scheduling: FunctionResponseScheduling.INTERRUPT,
  },
  {
    name: 'sobanura_ijambo',
    description: "Tanga ibisobanuro by'ijambo mu Kinyarwanda.",
    parameters: {
      type: 'OBJECT',
      properties: {
        ijambo: {
          type: 'STRING',
          description: 'Ijambo ryo gusobanura.',
        },
      },
      required: ['ijambo'],
    },
    isEnabled: true,
    scheduling: FunctionResponseScheduling.INTERRUPT,
  },
  {
    name: 'vuga_amakuru',
    description: "Tanga inkuru z'ingenzi ziri kuba mu Rwanda no ku isi.",
    parameters: {
      type: 'OBJECT',
      properties: {},
    },
    isEnabled: true,
    scheduling: FunctionResponseScheduling.INTERRUPT,
  },
];
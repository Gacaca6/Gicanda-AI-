/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import { FunctionCall } from '../state';
import { FunctionResponseScheduling } from '@google/genai';

export const personalAssistantTools: FunctionCall[] = [
  {
    name: 'menya_serivisi_irembo',
    description: 'Tanga amakuru kuri serivisi ziboneka ku Irembo.',
    parameters: {
      type: 'OBJECT',
      properties: {
        serivisi: {
          type: 'STRING',
          description: 'Izina rya serivisi yo gushaka, urugero: "gusaba pasiporo".',
        },
      },
    },
    isEnabled: true,
    scheduling: FunctionResponseScheduling.INTERRUPT,
  },
  {
    name: 'amakuru_ku_misoro',
    description: "Tanga amakuru ajyanye n'imisoro mu Rwanda.",
    parameters: {
      type: 'OBJECT',
      properties: {
        ubwoko_bw_umusoro: {
          type: 'STRING',
          description: 'Ubwoko bw\\\'umusoro ushaka kumenya, urugero: "TVA".',
        },
      },
    },
    isEnabled: true,
    scheduling: FunctionResponseScheduling.INTERRUPT,
  },
  {
    name: 'menya_amatora',
    description: 'Tanga amakuru ku matora ateganyijwe mu Rwanda.',
    parameters: {
      type: 'OBJECT',
      properties: {},
    },
    isEnabled: true,
    scheduling: FunctionResponseScheduling.INTERRUPT,
  },
];
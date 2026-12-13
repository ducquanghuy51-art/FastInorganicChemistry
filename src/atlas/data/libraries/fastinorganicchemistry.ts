import { VERSION } from 'fastinorganicchemistry';
import type { JsLibrary } from '../../types/atlas';
import { PILLAR_1_CONFIG, PILLAR_2_DATA, PILLAR_3_COMPUTE } from './pillarsCoreCompute';
import {
  PILLAR_4_THEMES,
  PILLAR_5_GRAPHICS,
  PILLAR_6_ERRORS,
  PILLAR_7_TYPES,
} from './pillarsGraphicsTypes';

const majorGroups = [
  PILLAR_1_CONFIG,
  PILLAR_2_DATA,
  PILLAR_3_COMPUTE,
  PILLAR_4_THEMES,
  PILLAR_5_GRAPHICS,
  PILLAR_6_ERRORS,
  PILLAR_7_TYPES,
] as const;

const groupCount = majorGroups.reduce((sum, mg) => sum + mg.groups.length, 0);
const itemCount = majorGroups.reduce(
  (sum, mg) => sum + mg.groups.reduce((gSum, g) => gSum + g.items.length, 0),
  0,
);

export const fastInorganicChemistryLibrary: JsLibrary = {
  id: 'fastinorganicchemistry',
  name: 'FastInorganicChemistry',
  packageName: 'fastinorganicchemistry',
  version: VERSION,
  description:
    'Thư viện tính toán thuần (pure functional, deterministic, zero runtime deps) và dựng hình SceneIR đa lớp cho Hóa học Vô cơ THPT / Đại học đại cương / Bồi dưỡng HSG.',
  majorGroups,
  groupCount,
  itemCount,
};

import { tpuPretrainingDive } from './tpuPretraining';
import { scaledInferenceDive } from './scaledInference';
import { billingSlmDive } from './billingSlm';
import { systemsSpotlight, systemsCatalog } from './systemsEngineering';

export const deepDivesList = [
  tpuPretrainingDive,
  scaledInferenceDive,
  billingSlmDive,
];

export const deepDivesBySlug = {
  [tpuPretrainingDive.slug]: tpuPretrainingDive,
  [scaledInferenceDive.slug]: scaledInferenceDive,
  [billingSlmDive.slug]: billingSlmDive,
};

export {
  tpuPretrainingDive,
  scaledInferenceDive,
  billingSlmDive,
  systemsSpotlight,
  systemsCatalog,
};

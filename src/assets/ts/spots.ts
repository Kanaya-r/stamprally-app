import type { StampSpot } from './types'

const RADIUS_M_LV1 = 100

export const SPOTS: StampSpot[] = [
  {
    id: 's1',
    name: 'ナディア札幌オフィス',
    location: { lat: 43.05768186928298, lng: 141.34459276014707 },
    radiusM: RADIUS_M_LV1,
    description: 'STEP1'
  },
  {
    id: 's2',
    name: '西11丁目駅',
    location: { lat: 43.058728412393116, lng: 141.3415273927349 },
    radiusM: RADIUS_M_LV1,
    description: 'STEP2'
  },
  {
    id: 's3',
    name: 'キラキラ公園',
    location: { lat: 42.64329954343844, lng: 141.62239023844242 },
    radiusM: RADIUS_M_LV1,
    description: 'STEP3'
  }
]

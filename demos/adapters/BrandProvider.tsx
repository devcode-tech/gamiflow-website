export interface DemoBrandConfig {
  id: string;
  name: string;
}

const DEMO_BRAND: DemoBrandConfig = {
  id: 'gamiflow',
  name: 'Gamiflow',
};

export function useBrand() {
  return { brand: DEMO_BRAND };
}

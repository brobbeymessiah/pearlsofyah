export const skills = [
  'Liquid Soap',
  'Shower Gel',
  'Bar Soap',
  'Thick Bleach',
  'After Wash / Fabric Softener',
  'Yoghurt',
  'Brown Sugar',
  'AC Installation',
  'CCTV Camera Installation',
] as const;

export interface Registration {
  name: string;
  phone: string;
  location: string;
}

export function isValidRegistration(value: unknown): value is Registration {
  if (!value || typeof value !== 'object') return false;
  const { name, phone, location } = value as Record<string, unknown>;
  return typeof name === 'string' && name.trim().length > 0 && name.length <= 100
    && typeof location === 'string' && location.trim().length > 0 && location.length <= 100
    && typeof phone === 'string' && phone.length <= 25
    && /^[+\d\s().-]+$/.test(phone) && phone.replace(/\D/g, '').length >= 9
    && phone.replace(/\D/g, '').length <= 15;
}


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

export function buildWhatsAppUrl(registration: Registration): string {
  const message = [
    'Hello, I would like to register for the Convocation & Free Skill Training on Saturday, 12 December 2026 at 9:00 AM.',
    '',
    'I am registering for the full program covering all the listed skills.',
    '',
    `Full name: ${registration.name}`,
    `Phone / WhatsApp: ${registration.phone}`,
    `Town / area: ${registration.location}`,
  ].join('\n');
  return `https://wa.me/233543278674?text=${encodeURIComponent(message)}`;
}


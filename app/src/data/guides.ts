export type Guide = {
  slug: string;
  title: string;
  eyebrow: string;
  description: string;
  theme: 'green' | 'orange';
};

// ADD A GUIDE CARD HERE: create a page in src/pages, then add its info to this list.
// Keep the slug in sync with the route you add in src/App.tsx.
export const guides: Guide[] = [
  {
    slug: 'kraken',
    title: 'Kraken motors',
    eyebrow: 'CTRE / Phoenix 6',
    description: 'Work with Kraken X60 and X44 motors using Talon FX controllers and Phoenix 6.',
    theme: 'green',
  },
  {
    slug: 'rev',
    title: 'REV motors',
    eyebrow: 'REV Robotics / REVLib',
    description: 'Build NEO motor subsystems with SPARK MAX controllers and REVLib.',
    theme: 'orange',
  },
];

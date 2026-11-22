import { placeholders, site } from './site';

/** Company legitimacy facts — labels are stable, values may be placeholders. */
export const companyFacts = [
  { label: 'Legal name', value: site.legalName, isPlaceholder: false },
  { label: 'Registration (CIN)', value: placeholders.cin.value, isPlaceholder: placeholders.cin.isPlaceholder },
  { label: 'Registered office', value: placeholders.address.value, isPlaceholder: placeholders.address.isPlaceholder },
  { label: 'Email', value: placeholders.email.value, isPlaceholder: placeholders.email.isPlaceholder },
  { label: 'Phone', value: placeholders.phone.value, isPlaceholder: placeholders.phone.isPlaceholder },
  { label: 'Founded', value: placeholders.founded.value, isPlaceholder: placeholders.founded.isPlaceholder },
] as const;

export const process = [
  {
    n: '01',
    title: 'Design with AI',
    body: 'Use AI to design the product, its screens, and its words, exploring far more ideas than one person could alone.',
  },
  {
    n: '02',
    title: 'Build with AI',
    body: 'Engineer features with AI coding copilots, keeping a human firmly in control of every decision.',
  },
  {
    n: '03',
    title: 'Ship & learn',
    body: 'Release to real users on the Play Store and App Store, then iterate on what they actually do.',
  },
] as const;

export const capabilities = [
  {
    icon: 'cpu',
    title: 'AI only where it saves work',
    body: 'Assembling a week of meals, looking up what goes into a dish, writing a recipe on request. If a feature works fine without a model, it does not get one.',
  },
  {
    icon: 'home',
    title: 'Built for how people actually live',
    body: 'PlanNEat plans meals around combinations like roti or rice with curry and sabji. Thrive gives credit for unplanned work and keeps the progress you’ve built through missed days.',
  },
  {
    icon: 'pen-tool',
    title: 'Small on purpose',
    body: 'Two apps, one person. Fewer features, finished properly, instead of a long list left half-done.',
  },
] as const;

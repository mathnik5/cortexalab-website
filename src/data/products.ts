import { links } from './links';
import { site } from './site';

export interface Product {
  id: string;
  name: string;
  status: 'live' | 'early-access';
  badge: string;
  tagline: string;
  body: string;
  chips: string[];
  /** Expanded features for /products. */
  features: { title: string; body: string }[];
  cta: { label: string; href: string }[];
}

export const planneat: Product = {
  id: 'planneat',
  name: site.appName,
  status: 'live',
  badge: 'LIVE',
  tagline: 'Plan Indian meals with AI.',
  body: 'PlanNEat plans a whole week of home-style Indian meals and builds your grocery list in minutes. It starts with 800+ preloaded dishes across 50+ regional cuisines, learns how your household eats, and lets AI assemble a balanced week, then auto-generates a deduplicated shopping list. More than 10,000 people have signed up, almost 9 in 10 of them without an ad. Everything free right now.',
  chips: ['800+ dishes', '50+ cuisines', 'AI weekly planning', 'Auto grocery list'],
  features: [
    {
      title: 'Built for Indian kitchens',
      body: '800+ dishes preloaded and pre-mapped to ingredients; plans the Indian way (roti/rice + curry + sabji), narrowed to your household by cuisine, diet and allergy.',
    },
    {
      title: 'Plan the week in minutes',
      body: 'The full week on one screen; copy/paste last week; drag-and-drop to rearrange.',
    },
    {
      title: 'Set your rules once',
      body: 'Meal shapes, weekly rhythm, diet/allergy filters and custom rules. AI builds a balanced week from your personalised menu.',
    },
    {
      title: 'Grocery list in an instant',
      body: 'One tap combines and deduplicates every ingredient, with auto clean-up; quantities are left to you by design.',
    },
    {
      title: 'Customise it',
      body: 'Add your own dishes (AI fetches base ingredients), edit ingredients permanently, and remove dishes you never make.',
    },
    {
      title: 'AI used where it saves real effort',
      body: 'Weekly planning, ingredient fetch, mood-based suggestions, cook-with-what-you-have and on-demand recipes, all cached and editable, never a gimmick.',
    },
  ],
  cta: [
    { label: 'Visit planneat.in', href: links.planneat.site },
    { label: 'Google Play', href: links.planneat.googlePlay },
    { label: 'App Store', href: links.planneat.appStore },
  ],
};

export const thrive: Product = {
  id: 'thrive',
  name: site.secondAppName,
  status: 'early-access',
  badge: 'EARLY ACCESS',
  tagline: 'Tasks, habits, goals and time in one app.',
  body: 'Plan your day, track your habits and see where your time went. Thrive keeps completed work visible, gives credit for unplanned work and keeps your progress intact when you miss a day.',
  chips: ['Daily Queue', 'Calendar and timers', 'Flexible habits', 'Effort-based scoring'],
  features: [
    {
      title: 'A Queue for today',
      body: 'See what’s due today and what’s overdue. Check off a task, add to a count or start a timer right from its card. Search, reorder and filter by color-coded category.',
    },
    {
      title: 'Check it off, count it or time it',
      body: 'Give each activity a completion, quantity or duration target. Track reading in pages or minutes, or log time alongside a quantity target such as three sets at the gym.',
    },
    {
      title: 'Flexible habits and routines',
      body: 'Set daily, weekday, weekly or monthly targets. Work toward a weekly reading target across several days or in one session, and chain habits into a step-by-step routine.',
    },
    {
      title: 'A calendar connected to your Queue',
      body: 'Schedule a task on the calendar and it appears in the Queue with its due time. Tasks with a due time appear as planned blocks, and logged sessions fill in your completed timeline.',
    },
    {
      title: 'Focus mode and timers',
      body: 'Open any item in focus mode and use a stopwatch or countdown. Pause and resume across the day, save each session and choose when to mark the task complete.',
    },
    {
      title: 'Log unplanned work',
      body: 'Add the urgent call or unexpected errand where it happened on your completed calendar. Its time and completion count toward your day.',
    },
    {
      title: 'One-tap templates and time breakdowns',
      body: 'Save activities such as commutes, appointments and errands as templates to schedule or log again. See how your recorded hours split across categories.',
    },
    {
      title: 'Daily progress that reflects effort',
      body: 'See a daily completion percentage, give important tasks more weight and turn on the optional Time Bonus to earn credit for work that takes longer than planned.',
    },
    {
      title: 'Progress that carries through missed days',
      body: 'Your score builds over time, and returning after a break earns a recovery bonus. Morning catch-up lets you log anything you forgot to record yesterday.',
    },
    {
      title: 'Goals with a plan',
      body: 'Set a target date, write why the goal matters and decide what you’ll do to reach it. Periodic reminders bring the goal back into view.',
    },
    {
      title: 'Reminders you can stack',
      body: 'Set multiple reminders for important items, such as a notification to prepare two days ahead and an alarm shortly before you need to leave.',
    },
  ],
  cta: [
    { label: 'Visit thriveapp.in', href: links.thrive.site },
    { label: 'Get early access', href: links.thrive.earlyAccess },
  ],
};

export const products = [planneat, thrive];

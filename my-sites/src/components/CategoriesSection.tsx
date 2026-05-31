import { Category } from '@/types';

interface CategoriesSectionProps {
  categories: Category[];
}

const peppyTips = [
  {
    title: 'Daily Exercise',
    description: 'A tired dog is a happy dog. Ensure at least 30-60 minutes of daily activity.',
    icon: '🎾',
    color: 'bg-blue-100 text-blue-600',
  },
  {
    title: 'Consistent Training',
    description: 'Short, daily 5-minute sessions are more effective than long weekly ones.',
    icon: '🦴',
    color: 'bg-green-100 text-green-600',
  },
  {
    title: 'Hydration First',
    description: 'Always keep a bowl of fresh, clean water available for your pup.',
    icon: '💧',
    color: 'bg-cyan-100 text-cyan-600',
  },
  {
    title: 'Love & Cuddles',
    description: 'Positive reinforcement and affection build an unbreakable bond.',
    icon: '❤️',
    color: 'bg-red-100 text-red-600',
  },
];

export default function CategoriesSection({ categories }: CategoriesSectionProps) {
  // Note: 'categories' prop is kept for parent component compatibility but UI is now focused on Peppy Tips.

  return (
    <section className="py-12 sm:py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">
            Peppy Tips
          </h2>
          <p className="mt-3 text-lg text-gray-600 max-w-2xl mx-auto">
            Quick advice for a happy, healthy, and energetic dog!
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {peppyTips.map((tip, index) => (
            <div
              key={index}
              className={`rounded-xl p-6 text-center transition-all duration-300 shadow-sm hover:shadow-md ${tip.color}`}
            >
              <div className="text-4xl mb-3">{tip.icon}</div>
              <h3 className="text-lg font-bold mb-2">{tip.title}</h3>
              <p className="text-sm opacity-90">{tip.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
import { UtensilsCrossed, Dog, Sparkles, GraduationCap, Car, ShoppingBag, Camera, Briefcase } from 'lucide-react';

export const categoryIconMap: Record<string, React.ElementType> = {
  'Food & Events': UtensilsCrossed,
  'Pet & Home': Dog,
  'Household': Sparkles,
  'Student & Skills': GraduationCap,
  'Transport & Errands': Car,
  'Shopping': ShoppingBag,
  'Photography': Camera,
  'default': Briefcase,
};

export const getCategoryIcon = (category: string): React.ElementType => {
  return categoryIconMap[category] || categoryIconMap['default'];
};

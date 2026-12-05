import {
  BookOpen,
  Briefcase,
  Building2,
  Compass,
  FileText,
  Home,
  Landmark,
  Layers,
  Users,
} from 'lucide-react';
import type { PracticeAreaItem } from '../data/chambersData';

interface PracticeIconProps {
  iconKey: PracticeAreaItem['iconKey'];
  className?: string;
}

export function PracticeIcon({ iconKey, className = 'h-5 w-5 text-[#B69A62]' }: PracticeIconProps) {
  const props = { className, strokeWidth: 1.25, 'aria-hidden': true as const };

  switch (iconKey) {
    case 'scale':
      return <Layers {...props} />;
    case 'landmark':
      return <Landmark {...props} />;
    case 'fileText':
      return <FileText {...props} />;
    case 'building':
      return <Building2 {...props} />;
    case 'home':
      return <Home {...props} />;
    case 'bookOpen':
      return <BookOpen {...props} />;
    case 'briefcase':
      return <Briefcase {...props} />;
    case 'shieldCheck':
      return <Compass {...props} />;
    case 'users':
      return <Users {...props} />;
    default:
      return <FileText {...props} />;
  }
}

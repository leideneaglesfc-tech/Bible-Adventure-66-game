import {
  Award,
  BookOpen,
  Compass,
  Crown,
  Feather,
  Flame,
  Gem,
  GraduationCap,
  Heart,
  KeyRound,
  Map,
  Music,
  Search,
  Shield,
  Sparkles,
  Star,
  Sun,
  Target,
  Trophy,
} from 'lucide-react';
import { BadgeTier } from '../types/game';

export const TIER_STYLES: Record<
  BadgeTier,
  {
    label: string;
    border: string;
    bg: string;
    iconBg: string;
    iconColor: string;
    bar: string;
    text: string;
  }
> = {
  bronze: {
    label: 'Bronze',
    border: 'border-[#c48b5c]/55',
    bg: 'bg-[#1c1713]',
    iconBg: 'bg-[#c48b5c]/15 border-[#c48b5c]/45',
    iconColor: 'text-[#d9a374]',
    bar: 'bg-[#c48b5c]',
    text: 'text-[#d9a374]',
  },
  silver: {
    label: 'Silver',
    border: 'border-[#b9c6d6]/55',
    bg: 'bg-[#161b24]',
    iconBg: 'bg-[#b9c6d6]/15 border-[#b9c6d6]/45',
    iconColor: 'text-[#d0dce8]',
    bar: 'bg-[#b9c6d6]',
    text: 'text-[#d0dce8]',
  },
  gold: {
    label: 'Gold',
    border: 'border-[#d4a853]/70',
    bg: 'bg-[#1c1912]',
    iconBg: 'bg-[#d4a853]/18 border-[#d4a853]/55',
    iconColor: 'text-[#e8c36c]',
    bar: 'bg-[#d4a853]',
    text: 'text-[#d4a853]',
  },
  legendary: {
    label: 'Crown',
    border: 'border-[#f5d37f]/80',
    bg: 'bg-[#211b10]',
    iconBg: 'bg-[#f5d37f]/22 border-[#f5d37f]/70',
    iconColor: 'text-[#ffe08a]',
    bar: 'bg-[#f5d37f]',
    text: 'text-[#ffe08a]',
  },
};

export function BadgeGlyph({ icon, className }: { icon: string; className?: string }) {
  switch (icon) {
    case 'sun':
      return <Sun className={className} aria-hidden="true" />;
    case 'compass':
      return <Compass className={className} aria-hidden="true" />;
    case 'map':
      return <Map className={className} aria-hidden="true" />;
    case 'shield':
      return <Shield className={className} aria-hidden="true" />;
    case 'book':
      return <BookOpen className={className} aria-hidden="true" />;
    case 'heart':
      return <Heart className={className} aria-hidden="true" />;
    case 'music':
      return <Music className={className} aria-hidden="true" />;
    case 'flame':
      return <Flame className={className} aria-hidden="true" />;
    case 'crown':
      return <Crown className={className} aria-hidden="true" />;
    case 'trophy':
      return <Trophy className={className} aria-hidden="true" />;
    case 'gem':
      return <Gem className={className} aria-hidden="true" />;
    case 'search':
      return <Search className={className} aria-hidden="true" />;
    case 'sparkles':
      return <Sparkles className={className} aria-hidden="true" />;
    case 'key':
      return <KeyRound className={className} aria-hidden="true" />;
    case 'award':
      return <Award className={className} aria-hidden="true" />;
    case 'star':
      return <Star className={className} aria-hidden="true" />;
    case 'target':
      return <Target className={className} aria-hidden="true" />;
    case 'graduation':
      return <GraduationCap className={className} aria-hidden="true" />;
    case 'feather':
      return <Feather className={className} aria-hidden="true" />;
    default:
      return <Award className={className} aria-hidden="true" />;
  }
}

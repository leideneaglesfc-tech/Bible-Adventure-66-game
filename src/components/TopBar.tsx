import { AppScreen } from '../types/game';
import bibleCrossIcon from '../assets/images/bible_cross_icon_1798302245421.jpg';

interface TopBarProps {
  currentScreen: AppScreen;
  onNavigate: (screen: AppScreen) => void;
  onPlayGenesis: () => void;
  hasStarted: boolean;
}

export function TopBar({
  currentScreen,
  onNavigate,
  onPlayGenesis,
  hasStarted,
}: TopBarProps) {
  const navItems: { label: string; screen: AppScreen }[] = [
    { label: 'Home', screen: 'menu' },
    { label: 'Books', screen: 'books' },
    { label: 'Chapters', screen: 'chapters' },
    { label: 'Profile', screen: 'profile' },
  ];

  return (
    <header className="sticky top-0 z-40 h-16 w-full border-b border-[#f5f0e6]/10 bg-[#0e1117]/95">
      <div className="mx-auto flex h-full max-w-[1320px] items-center justify-between gap-6 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Game emblem + single-line brand wordmark */}
        <button
          type="button"
          onClick={() => onNavigate('menu')}
          className="font-display group inline-flex cursor-pointer items-center gap-2.5 text-base font-semibold tracking-wider text-[#f5f0e6] whitespace-nowrap shrink-0 transition-colors hover:text-[#d4a853] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d4a853] sm:text-lg"
        >
          <img
            src={bibleCrossIcon}
            alt="Bible Adventures 66 emblem"
            referrerPolicy="no-referrer"
            className="h-9 w-9 rounded-lg border border-[#d4a853]/45 object-cover shadow-[0_0_12px_rgba(212,168,83,0.2)] transition-transform group-hover:scale-105"
          />
          <span>Bible Adventures 66</span>
        </button>

        {/* Zone 2: Clean single-line text nav links */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-6 md:flex"
        >
          {navItems.map((item) => {
            const isActive =
              currentScreen === item.screen ||
              (item.screen === 'chapters' && currentScreen === 'story_preview');
            return (
              <button
                key={item.screen}
                type="button"
                onClick={() => onNavigate(item.screen)}
                className={`relative cursor-pointer py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d4a853] ${
                  isActive
                    ? 'text-[#d4a853]'
                    : 'text-[#b5ae9e] hover:text-[#f5f0e6]'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-[21px] h-[2px] bg-[#d4a853]"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single primary action */}
        <button
          type="button"
          onClick={onPlayGenesis}
          className="cursor-pointer rounded-md bg-[#d4a853] px-4 py-2 text-xs font-semibold text-[#0e1117] whitespace-nowrap shrink-0 transition-colors hover:bg-[#e2bc6f] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f5f0e6] sm:text-sm"
        >
          {hasStarted ? 'Resume 3D' : 'Play Genesis 1'}
        </button>
      </div>
    </header>
  );
}

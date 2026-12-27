import { ArrowRight, Award, BookOpen, Cloud, Compass, Gamepad2, Monitor, Smartphone, Zap } from 'lucide-react';
import { BADGE_CATALOG, computeProfileStats } from '../data/achievements';
import {
  NT_BOOKS,
  NT_CHAPTER_COUNT,
  OT_BOOKS,
  OT_CHAPTER_COUNT,
  TOTAL_BOOKS,
  TOTAL_CHAPTERS,
} from '../data/bibleCatalog';
import { ControlMode, GraphicsQuality, PlayerProfile, Testament } from '../types/game';
import bibleCrossIcon from '../assets/images/bible_cross_icon_1798302245421.jpg';

const HERO_IMG = '/src/assets/images/menu_hero_creation_1798225936085.jpg';
const OT_IMG = '/src/assets/images/ot_banner_scroll_1798225935191.jpg';
const NT_IMG = '/src/assets/images/nt_banner_sea_1798225934971.jpg';

interface MainMenuProps {
  profile: PlayerProfile;
  completedCount: number;
  cloudEmail: string | null;
  onPlayGenesis: () => void;
  onOpenTestament: (testament: Testament) => void;
  onOpenChapters: () => void;
  onOpenBadges: () => void;
  onOpenSync: () => void;
  onSetControlMode: (mode: ControlMode) => void;
  onSetGraphicsQuality: (quality: GraphicsQuality) => void;
}

export function MainMenu({
  profile,
  completedCount,
  cloudEmail,
  onPlayGenesis,
  onOpenTestament,
  onOpenChapters,
  onOpenBadges,
  onOpenSync,
  onSetControlMode,
  onSetGraphicsQuality,
}: MainMenuProps) {
  const otCompleted = Object.keys(profile.completedChapters).filter(
    (k) => Number(k) <= OT_CHAPTER_COUNT
  ).length;
  const ntCompleted = completedCount - otCompleted;
  const stats = computeProfileStats(profile);
  const badgeUnlockedCount = Object.keys(profile.unlockedBadges ?? {}).length;

  return (
    <main className="mx-auto w-full max-w-[1320px] px-4 pb-20 pt-6 sm:px-6 lg:px-8">
      {/* Cinematic Hero */}
      <section className="relative min-h-[460px] overflow-hidden rounded-xl border border-[#f5f0e6]/12 bg-[#151a24] sm:min-h-[520px]">
        <img
          src={HERO_IMG}
          alt="Golden sunbeams breaking over primordial waters and newly formed green hills"
          referrerPolicy="no-referrer"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#0e1117]/95 via-[#0e1117]/55 to-[#0e1117]/25"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#0e1117]/85 via-[#0e1117]/40 to-transparent"
        />

        <div className="relative z-10 flex min-h-[460px] flex-col justify-end p-6 sm:min-h-[520px] sm:p-10 lg:p-12">
          <div className="max-w-2xl">
            <div className="mb-4 flex items-center gap-3.5">
              <img
                src={bibleCrossIcon}
                alt="Bible Adventures 66 Bible and golden cross icon"
                referrerPolicy="no-referrer"
                className="h-14 w-14 shrink-0 rounded-xl border border-[#d4a853]/60 object-cover shadow-[0_8px_24px_rgba(0,0,0,0.45),0_0_20px_rgba(212,168,83,0.22)] sm:h-16 sm:w-16"
              />
              <p className="text-xs font-medium tracking-wide text-[#d4a853] sm:text-sm">
                {profile.name} · {completedCount.toLocaleString()} / {TOTAL_CHAPTERS.toLocaleString()} chapters completed · {TOTAL_BOOKS} books
              </p>
            </div>
            <h1 className="font-display text-balance text-3xl font-semibold leading-tight text-[#f5f0e6] sm:text-5xl lg:text-[3.25rem]">
              Walk Through Every Chapter of Scripture
            </h1>
            <p className="mt-4 max-w-[60ch] text-sm leading-relaxed text-[#d9d2c4] sm:text-base">
              Begin with Genesis Chapter 1 and carry the exact same 3D world exploration, character controls, storytelling voice, and scripture reader across all 66 books and 1,189 chapters—from Creation to Revelation.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onPlayGenesis}
                className="inline-flex cursor-pointer items-center gap-2 rounded-md bg-[#d4a853] px-6 py-3 text-sm font-semibold text-[#0e1117] whitespace-nowrap transition-colors hover:bg-[#e2bc6f] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f5f0e6]"
              >
                <Compass className="h-4 w-4" aria-hidden="true" />
                <span>Play Genesis 1 (3D)</span>
              </button>
              <button
                type="button"
                onClick={onOpenChapters}
                className="inline-flex cursor-pointer items-center gap-2 rounded-md border border-[#f5f0e6]/25 bg-[#0e1117]/75 px-5 py-3 text-sm font-medium text-[#f5f0e6] whitespace-nowrap transition-colors hover:border-[#d4a853] hover:text-[#d4a853] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d4a853]"
              >
                <BookOpen className="h-4 w-4" aria-hidden="true" />
                <span>Browse 1,189 Chapters</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Progress, Control Layout & Graphics Quality Strip */}
      <section className="mt-6 grid grid-cols-1 gap-4 rounded-xl border border-[#f5f0e6]/10 bg-[#151a24] p-5 sm:grid-cols-2 lg:grid-cols-5 lg:items-center">
        <div>
          <p className="text-xs text-[#b5ae9e]">Total Progress</p>
          <p className="mt-1 text-xl font-semibold text-[#f5f0e6] tabular-nums">
            {completedCount.toLocaleString()} / {TOTAL_CHAPTERS.toLocaleString()}
          </p>
        </div>
        <div>
          <p className="text-xs text-[#b5ae9e]">Next Unlocked Chapter</p>
          <p className="mt-1 text-xl font-semibold text-[#d4a853] tabular-nums">
            #{profile.highestUnlockedGlobalIndex.toLocaleString()}
          </p>
        </div>
        <div>
          <p className="text-xs text-[#b5ae9e]">Books Cataloged</p>
          <p className="mt-1 text-xl font-semibold text-[#f5f0e6] tabular-nums">
            {OT_BOOKS.length} OT · {NT_BOOKS.length} NT
          </p>
        </div>
        <div className="flex flex-col gap-1.5">
          <span className="text-xs text-[#b5ae9e]">Control Layout</span>
          <div className="inline-flex w-fit items-center gap-1 rounded-md border border-[#f5f0e6]/12 bg-[#0e1117] p-1">
            <button
              type="button"
              onClick={() => onSetControlMode('pc')}
              className={`inline-flex cursor-pointer items-center gap-1.5 rounded px-2.5 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
                profile.controlMode === 'pc'
                  ? 'bg-[#d4a853] text-[#0e1117]'
                  : 'text-[#b5ae9e] hover:text-[#f5f0e6]'
              }`}
            >
              <Gamepad2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>PC</span>
            </button>
            <button
              type="button"
              onClick={() => onSetControlMode('android')}
              className={`inline-flex cursor-pointer items-center gap-1.5 rounded px-2.5 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
                profile.controlMode === 'android'
                  ? 'bg-[#d4a853] text-[#0e1117]'
                  : 'text-[#b5ae9e] hover:text-[#f5f0e6]'
              }`}
            >
              <Smartphone className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Touch</span>
            </button>
          </div>
        </div>
        <div className="flex flex-col gap-1.5">
          <span className="text-xs text-[#b5ae9e]">Graphics Quality</span>
          <div className="inline-flex w-fit items-center gap-1 rounded-md border border-[#f5f0e6]/12 bg-[#0e1117] p-1">
            <button
              type="button"
              onClick={() => onSetGraphicsQuality('mobile-lite')}
              className={`inline-flex cursor-pointer items-center gap-1.5 rounded px-2.5 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
                profile.graphicsQuality === 'mobile-lite'
                  ? 'bg-[#d4a853] text-[#0e1117]'
                  : 'text-[#b5ae9e] hover:text-[#f5f0e6]'
              }`}
            >
              <Zap className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Mobile Lite</span>
            </button>
            <button
              type="button"
              onClick={() => onSetGraphicsQuality('pc-high')}
              className={`inline-flex cursor-pointer items-center gap-1.5 rounded px-2.5 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
                profile.graphicsQuality === 'pc-high'
                  ? 'bg-[#d4a853] text-[#0e1117]'
                  : 'text-[#b5ae9e] hover:text-[#f5f0e6]'
              }`}
            >
              <Monitor className="h-3.5 w-3.5" aria-hidden="true" />
              <span>PC High</span>
            </button>
          </div>
        </div>
      </section>

      {/* Badges & Cross-Device Account Sync Row */}
      <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
        <button
          type="button"
          onClick={onOpenBadges}
          className="flex w-full cursor-pointer flex-wrap items-center justify-between gap-4 rounded-xl border border-[#d4a853]/30 bg-[#181610] px-5 py-3.5 text-left transition-colors hover:border-[#d4a853]/75 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d4a853]"
        >
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#d4a853]/45 bg-[#d4a853]/15">
              <Award className="h-5 w-5 text-[#d4a853]" aria-hidden="true" />
            </div>
            <div>
              <p className="font-display text-sm font-semibold text-[#f5f0e6]">
                Badges & Achievements
              </p>
              <p className="text-xs text-[#c7c0b2] tabular-nums">
                {badgeUnlockedCount} / {BADGE_CATALOG.length} badges · {stats.relicsFound} relics · {stats.perfectQuizzes} perfect quizzes
              </p>
            </div>
          </div>
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#d4a853]">
            <span>View Badges</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </span>
        </button>

        <button
          type="button"
          onClick={onOpenSync}
          className={`flex w-full cursor-pointer flex-wrap items-center justify-between gap-4 rounded-xl border px-5 py-3.5 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d4a853] ${
            cloudEmail
              ? 'border-[#8cb373]/35 bg-[#131b17] hover:border-[#8cb373]/75'
              : 'border-[#f5f0e6]/12 bg-[#151a24] hover:border-[#d4a853]/65'
          }`}
        >
          <div className="flex items-center gap-3">
            <div
              className={`flex h-10 w-10 items-center justify-center rounded-lg border ${
                cloudEmail
                  ? 'border-[#8cb373]/45 bg-[#8cb373]/15 text-[#8cb373]'
                  : 'border-[#f5f0e6]/15 bg-[#0e1117] text-[#d4a853]'
              }`}
            >
              <Cloud className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <p className="font-display text-sm font-semibold text-[#f5f0e6]">
                {cloudEmail ? 'Account Synced' : 'Link Across Devices'}
              </p>
              <p className="text-xs text-[#c7c0b2]">
                {cloudEmail
                  ? `Synced as ${cloudEmail}`
                  : 'Sign in with Google to sync progress on PC & phone'}
              </p>
            </div>
          </div>
          <span
            className={`inline-flex items-center gap-1.5 text-xs font-semibold ${
              cloudEmail ? 'text-[#8cb373]' : 'text-[#d4a853]'
            }`}
          >
            <span>{cloudEmail ? 'Manage' : 'Sign In'}</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </span>
        </button>
      </div>

      {/* Old & New Testament Selection */}
      <section className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
        <button
          type="button"
          onClick={() => onOpenTestament('OT')}
          className="group relative flex min-h-[280px] cursor-pointer flex-col justify-end overflow-hidden rounded-xl border border-[#f5f0e6]/12 bg-[#151a24] text-left transition-colors hover:border-[#d4a853]/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d4a853]"
        >
          <img
            src={OT_IMG}
            alt="Ancient cedar valleys and terraced limestone hills overlooking a river at dawn"
            referrerPolicy="no-referrer"
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#0e1117]/95 via-[#0e1117]/55 to-transparent"
          />
          <div className="relative z-10 p-6 sm:p-8">
            <p className="text-xs text-[#d4a853] tabular-nums">
              {OT_BOOKS.length} Books · {OT_CHAPTER_COUNT} Chapters · {otCompleted} Completed
            </p>
            <div className="mt-1 flex items-center justify-between gap-4">
              <h2 className="font-display text-2xl font-semibold text-[#f5f0e6] sm:text-3xl">
                Old Testament
              </h2>
              <ArrowRight
                className="h-5 w-5 text-[#d4a853] transition-transform group-hover:translate-x-1"
                aria-hidden="true"
              />
            </div>
            <p className="mt-2 max-w-md text-sm text-[#d9d2c4]">
              Law, History, Poetry & Wisdom, Major Prophets, and Minor Prophets — starting with Genesis Chapter 1.
            </p>
          </div>
        </button>

        <button
          type="button"
          onClick={() => onOpenTestament('NT')}
          className="group relative flex min-h-[280px] cursor-pointer flex-col justify-end overflow-hidden rounded-xl border border-[#f5f0e6]/12 bg-[#151a24] text-left transition-colors hover:border-[#d4a853]/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d4a853]"
        >
          <img
            src={NT_IMG}
            alt="Tranquil Sea of Galilee at sunrise with wooden fishing boat and olive trees"
            referrerPolicy="no-referrer"
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#0e1117]/95 via-[#0e1117]/55 to-transparent"
          />
          <div className="relative z-10 p-6 sm:p-8">
            <p className="text-xs text-[#d4a853] tabular-nums">
              {NT_BOOKS.length} Books · {NT_CHAPTER_COUNT} Chapters · {ntCompleted} Completed
            </p>
            <div className="mt-1 flex items-center justify-between gap-4">
              <h2 className="font-display text-2xl font-semibold text-[#f5f0e6] sm:text-3xl">
                New Testament
              </h2>
              <ArrowRight
                className="h-5 w-5 text-[#d4a853] transition-transform group-hover:translate-x-1"
                aria-hidden="true"
              />
            </div>
            <p className="mt-2 max-w-md text-sm text-[#d9d2c4]">
              Gospels, Acts, Pauline Letters, General Letters, and Prophecy through Revelation Chapter 22.
            </p>
          </div>
        </button>
      </section>

      {/* Licensing & Milestone Note */}
      <footer className="mt-12 border-t border-[#f5f0e6]/10 pt-6 text-xs leading-relaxed text-[#b5ae9e]">
        <p>
          Scripture belongs to God; the New King James Version (NKJV) translation wording is copyrighted. This playable foundation presents faithful summaries, classic phrasing, and exact NKJV chapter references while keeping slots ready for licensed NKJV text integration.
        </p>
      </footer>
    </main>
  );
}

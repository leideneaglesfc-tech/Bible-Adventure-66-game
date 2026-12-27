import { useMemo, useState } from 'react';
import { Lock } from 'lucide-react';
import {
  BADGE_CATALOG,
  computeProfileStats,
  getBadgeProgress,
} from '../data/achievements';
import { BadgeCategory, PlayerProfile } from '../types/game';
import { BadgeGlyph, TIER_STYLES } from './BadgeIcon';

interface BadgesShowcaseProps {
  profile: PlayerProfile;
}

type FilterKey = 'all' | BadgeCategory;

const FILTERS: { key: FilterKey; label: string }[] = [
  { key: 'all', label: 'All Badges' },
  { key: 'milestone', label: 'Milestones' },
  { key: 'collectible', label: 'Collectibles' },
  { key: 'quiz', label: 'Quiz 100%' },
];

export function BadgesShowcase({ profile }: BadgesShowcaseProps) {
  const [filter, setFilter] = useState<FilterKey>('all');

  const { stats, items, unlockedTotal } = useMemo(() => {
    const computedStats = computeProfileStats(profile);
    const enriched = BADGE_CATALOG.map((badge) => ({
      badge,
      progress: getBadgeProgress(badge, profile, computedStats),
      unlockedAt: profile.unlockedBadges?.[badge.id] ?? null,
    }));
    return {
      stats: computedStats,
      items: enriched,
      unlockedTotal: enriched.filter((e) => e.progress.unlocked).length,
    };
  }, [profile]);

  const visible = filter === 'all' ? items : items.filter((i) => i.badge.category === filter);

  return (
    <section className="mt-8" id="badges-section">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#f5f0e6]/10 pb-4">
        <div>
          <p className="text-xs font-medium text-[#d4a853] tabular-nums">
            {unlockedTotal} / {BADGE_CATALOG.length} Badges Unlocked
          </p>
          <h2 className="font-display mt-1 text-2xl font-semibold text-[#f5f0e6]">
            Badges & Achievements
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {FILTERS.map((f) => {
            const active = filter === f.key;
            return (
              <button
                key={f.key}
                type="button"
                onClick={() => setFilter(f.key)}
                className={`cursor-pointer rounded-md border px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
                  active
                    ? 'border-[#d4a853] bg-[#d4a853] text-[#0e1117]'
                    : 'border-[#f5f0e6]/15 bg-[#151a24] text-[#b5ae9e] hover:border-[#d4a853]/60 hover:text-[#f5f0e6]'
                }`}
              >
                {f.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Achievement Summary Counters */}
      <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
        <div className="rounded-lg border border-[#f5f0e6]/10 bg-[#151a24] p-4">
          <p className="text-xs text-[#b5ae9e]">Milestones Completed</p>
          <p className="mt-1 text-xl font-semibold text-[#f5f0e6] tabular-nums">
            {stats.completedTotal.toLocaleString()} chapters
          </p>
        </div>
        <div className="rounded-lg border border-[#f5f0e6]/10 bg-[#151a24] p-4">
          <p className="text-xs text-[#b5ae9e]">Hidden Relics Found</p>
          <p className="mt-1 text-xl font-semibold text-[#d4a853] tabular-nums">
            {stats.relicsFound.toLocaleString()}
          </p>
        </div>
        <div className="rounded-lg border border-[#f5f0e6]/10 bg-[#151a24] p-4">
          <p className="text-xs text-[#b5ae9e]">Perfect Quizzes (100%)</p>
          <p className="mt-1 text-xl font-semibold text-[#8cb373] tabular-nums">
            {stats.perfectQuizzes.toLocaleString()}
          </p>
        </div>
      </div>

      {/* Badge Grid */}
      <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map(({ badge, progress, unlockedAt }) => {
          const style = TIER_STYLES[badge.tier];
          const pct =
            progress.target > 0
              ? Math.min(100, Math.round((progress.current / progress.target) * 100))
              : 0;
          return (
            <article
              key={badge.id}
              className={`flex flex-col justify-between rounded-xl border p-4 transition-colors ${
                progress.unlocked
                  ? `${style.border} ${style.bg}`
                  : 'border-[#f5f0e6]/10 bg-[#12161f] opacity-85'
              }`}
            >
              <div className="flex items-start gap-3">
                <div
                  className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border ${
                    progress.unlocked
                      ? style.iconBg
                      : 'border-[#f5f0e6]/12 bg-[#0e1117]'
                  }`}
                >
                  {progress.unlocked ? (
                    <BadgeGlyph icon={badge.icon} className={`h-5 w-5 ${style.iconColor}`} />
                  ) : (
                    <Lock className="h-4 w-4 text-[#6f6b63]" aria-hidden="true" />
                  )}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-display truncate text-sm font-semibold text-[#f5f0e6]">
                      {badge.title}
                    </h3>
                    <span
                      className={`text-[10px] font-semibold uppercase tracking-wide ${
                        progress.unlocked ? style.text : 'text-[#7c766b]'
                      }`}
                    >
                      {style.label}
                    </span>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-[#b5ae9e]">
                    {badge.description}
                  </p>
                </div>
              </div>

              <div className="mt-4">
                {progress.unlocked ? (
                  <p className={`text-[11px] font-medium ${style.text}`}>
                    Unlocked
                    {unlockedAt
                      ? ` · ${new Date(unlockedAt).toLocaleDateString()}`
                      : ''}
                  </p>
                ) : (
                  <>
                    <div className="flex items-center justify-between text-[11px] text-[#9b9487] tabular-nums">
                      <span>Progress</span>
                      <span>
                        {progress.current.toLocaleString()} / {progress.target.toLocaleString()}
                      </span>
                    </div>
                    <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-[#0e1117]">
                      <div
                        className={`h-full transition-all ${style.bar}`}
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

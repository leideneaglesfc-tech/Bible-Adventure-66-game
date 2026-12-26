import { FormEvent, useState } from 'react';
import {
  Check,
  Gamepad2,
  Plus,
  RotateCcw,
  Smartphone,
  Trash2,
  Volume2,
  VolumeX,
} from 'lucide-react';
import {
  NT_CHAPTER_COUNT,
  OT_CHAPTER_COUNT,
  TOTAL_CHAPTERS,
} from '../data/bibleCatalog';
import { ControlMode, GraphicsQuality, PlayerProfile } from '../types/game';

interface ProfilePanelProps {
  profiles: PlayerProfile[];
  activeProfile: PlayerProfile;
  onSelectProfile: (id: string) => void;
  onCreateProfile: (name: string) => void;
  onDeleteProfile: (id: string) => void;
  onResetProgress: (id: string) => void;
  onSetControlMode: (mode: ControlMode) => void;
  onSetGraphicsQuality: (quality: GraphicsQuality) => void;
  onToggleSound: () => void;
}

export function ProfilePanel({
  profiles,
  activeProfile,
  onSelectProfile,
  onCreateProfile,
  onDeleteProfile,
  onResetProgress,
  onSetControlMode,
  onSetGraphicsQuality,
  onToggleSound,
}: ProfilePanelProps) {
  const [newName, setNewName] = useState('');
  const [confirmReset, setConfirmReset] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = newName.trim();
    if (!trimmed) return;
    onCreateProfile(trimmed);
    setNewName('');
  };

  const totalDone = Object.keys(activeProfile.completedChapters).length;
  const otDone = Object.keys(activeProfile.completedChapters).filter(
    (k) => Number(k) <= OT_CHAPTER_COUNT
  ).length;
  const ntDone = totalDone - otDone;

  return (
    <main className="mx-auto w-full max-w-4xl px-4 pb-20 pt-8 sm:px-6">
      <div className="border-b border-[#f5f0e6]/10 pb-6">
        <p className="text-xs text-[#d4a853]">Saved Locally on This Device</p>
        <h1 className="font-display mt-1 text-3xl font-semibold text-[#f5f0e6] sm:text-4xl">
          Player Profiles & Controls
        </h1>
      </div>

      {/* Active Profile Summary */}
      <section className="mt-6 grid grid-cols-1 gap-4 rounded-xl border border-[#f5f0e6]/10 bg-[#151a24] p-6 sm:grid-cols-3">
        <div>
          <p className="text-xs text-[#b5ae9e]">Active Player</p>
          <p className="font-display mt-1 text-2xl font-semibold text-[#f5f0e6]">
            {activeProfile.name}
          </p>
          <p className="mt-1 text-xs text-[#d4a853] tabular-nums">
            Unlocked through chapter #{activeProfile.highestUnlockedGlobalIndex.toLocaleString()}
          </p>
        </div>
        <div>
          <p className="text-xs text-[#b5ae9e]">Old Testament</p>
          <p className="mt-1 text-xl font-semibold text-[#f5f0e6] tabular-nums">
            {otDone} / {OT_CHAPTER_COUNT}
          </p>
          <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[#0e1117]">
            <div
              className="h-full bg-[#d4a853]"
              style={{ width: `${Math.min(100, (otDone / OT_CHAPTER_COUNT) * 100)}%` }}
            />
          </div>
        </div>
        <div>
          <p className="text-xs text-[#b5ae9e]">New Testament</p>
          <p className="mt-1 text-xl font-semibold text-[#f5f0e6] tabular-nums">
            {ntDone} / {NT_CHAPTER_COUNT}
          </p>
          <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[#0e1117]">
            <div
              className="h-full bg-[#8cb373]"
              style={{ width: `${Math.min(100, (ntDone / NT_CHAPTER_COUNT) * 100)}%` }}
            />
          </div>
        </div>
      </section>

      {/* Controls & Audio Settings */}
      <section className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="rounded-xl border border-[#f5f0e6]/10 bg-[#151a24] p-5">
          <h2 className="text-sm font-semibold text-[#f5f0e6]">Platform Control Layout</h2>
          <p className="mt-1 text-xs text-[#b5ae9e]">
            Switch anytime between keyboard/mouse for Windows PC and virtual touch controls for Android.
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => onSetControlMode('pc')}
              className={`inline-flex cursor-pointer items-center gap-2 rounded-md border px-4 py-2 text-xs font-semibold transition-colors ${
                activeProfile.controlMode === 'pc'
                  ? 'border-[#d4a853] bg-[#d4a853] text-[#0e1117]'
                  : 'border-[#f5f0e6]/15 bg-[#0e1117] text-[#e6dfd3] hover:border-[#d4a853]'
              }`}
            >
              <Gamepad2 className="h-4 w-4" aria-hidden="true" />
              <span>Windows PC</span>
            </button>
            <button
              type="button"
              onClick={() => onSetControlMode('android')}
              className={`inline-flex cursor-pointer items-center gap-2 rounded-md border px-4 py-2 text-xs font-semibold transition-colors ${
                activeProfile.controlMode === 'android'
                  ? 'border-[#d4a853] bg-[#d4a853] text-[#0e1117]'
                  : 'border-[#f5f0e6]/15 bg-[#0e1117] text-[#e6dfd3] hover:border-[#d4a853]'
              }`}
            >
              <Smartphone className="h-4 w-4" aria-hidden="true" />
              <span>Android Touch</span>
            </button>
          </div>

          <h2 className="mt-5 text-sm font-semibold text-[#f5f0e6]">Graphics Quality</h2>
          <p className="mt-1 text-xs text-[#b5ae9e]">
            Mobile Lite caps resolution at 1.5x and disables heavy shadows to prevent crashes on Android phones.
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => onSetGraphicsQuality('mobile-lite')}
              className={`cursor-pointer rounded-md border px-4 py-2 text-xs font-semibold transition-colors ${
                activeProfile.graphicsQuality === 'mobile-lite'
                  ? 'border-[#d4a853] bg-[#d4a853] text-[#0e1117]'
                  : 'border-[#f5f0e6]/15 bg-[#0e1117] text-[#e6dfd3] hover:border-[#d4a853]'
              }`}
            >
              Mobile Lite
            </button>
            <button
              type="button"
              onClick={() => onSetGraphicsQuality('pc-high')}
              className={`cursor-pointer rounded-md border px-4 py-2 text-xs font-semibold transition-colors ${
                activeProfile.graphicsQuality === 'pc-high'
                  ? 'border-[#d4a853] bg-[#d4a853] text-[#0e1117]'
                  : 'border-[#f5f0e6]/15 bg-[#0e1117] text-[#e6dfd3] hover:border-[#d4a853]'
              }`}
            >
              PC High
            </button>
          </div>
        </div>

        <div className="rounded-xl border border-[#f5f0e6]/10 bg-[#151a24] p-5">
          <h2 className="text-sm font-semibold text-[#f5f0e6]">Audio & Reset</h2>
          <p className="mt-1 text-xs text-[#b5ae9e]">
            Procedural chimes play on creation milestones, quiz answers, and chapter completion.
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={onToggleSound}
              className="inline-flex cursor-pointer items-center gap-2 rounded-md border border-[#f5f0e6]/15 bg-[#0e1117] px-4 py-2 text-xs font-semibold text-[#f5f0e6] hover:border-[#d4a853]"
            >
              {activeProfile.soundEnabled ? (
                <>
                  <Volume2 className="h-4 w-4 text-[#d4a853]" aria-hidden="true" />
                  <span>Sound On</span>
                </>
              ) : (
                <>
                  <VolumeX className="h-4 w-4 text-[#b5ae9e]" aria-hidden="true" />
                  <span>Sound Off</span>
                </>
              )}
            </button>

            {!confirmReset ? (
              <button
                type="button"
                onClick={() => setConfirmReset(true)}
                className="inline-flex cursor-pointer items-center gap-2 rounded-md border border-[#f5f0e6]/15 bg-[#0e1117] px-4 py-2 text-xs font-medium text-[#d9d2c4] hover:border-[#b95757] hover:text-[#df7a7a]"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Reset Progress</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={() => {
                  onResetProgress(activeProfile.id);
                  setConfirmReset(false);
                }}
                className="cursor-pointer rounded-md bg-[#b95757] px-4 py-2 text-xs font-semibold text-[#f5f0e6] hover:bg-[#cc6666]"
              >
                Confirm Reset
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Switch or Create Profiles */}
      <section className="mt-8">
        <h2 className="font-display text-xl font-semibold text-[#f5f0e6]">
          Saved Profiles
        </h2>
        <div className="mt-4 space-y-2.5">
          {profiles.map((p) => {
            const isCurrent = p.id === activeProfile.id;
            const done = Object.keys(p.completedChapters).length;
            return (
              <div
                key={p.id}
                className={`flex flex-wrap items-center justify-between gap-3 rounded-lg border p-4 ${
                  isCurrent
                    ? 'border-[#d4a853]/65 bg-[#1b1a14]'
                    : 'border-[#f5f0e6]/10 bg-[#151a24]'
                }`}
              >
                <div>
                  <p className="font-medium text-[#f5f0e6]">{p.name}</p>
                  <p className="text-xs text-[#b5ae9e] tabular-nums">
                    {done.toLocaleString()} / {TOTAL_CHAPTERS.toLocaleString()} chapters completed ·{' '}
                    {p.controlMode === 'pc' ? 'Windows PC' : 'Android Touch'}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  {isCurrent ? (
                    <span className="inline-flex items-center gap-1 text-xs font-medium text-[#d4a853]">
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Active</span>
                    </span>
                  ) : (
                    <button
                      type="button"
                      onClick={() => onSelectProfile(p.id)}
                      className="cursor-pointer rounded-md border border-[#f5f0e6]/20 bg-[#0e1117] px-3 py-1.5 text-xs font-medium text-[#f5f0e6] hover:border-[#d4a853]"
                    >
                      Switch
                    </button>
                  )}

                  {profiles.length > 1 && (
                    <button
                      type="button"
                      onClick={() => onDeleteProfile(p.id)}
                      aria-label={`Delete profile ${p.name}`}
                      className="cursor-pointer rounded-md p-1.5 text-[#8f897d] hover:bg-[#2a1717] hover:text-[#df7a7a]"
                    >
                      <Trash2 className="h-4 w-4" aria-hidden="true" />
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        <form onSubmit={handleSubmit} className="mt-5 flex flex-wrap gap-2">
          <input
            type="text"
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            maxLength={28}
            placeholder="New player name..."
            className="min-w-[220px] flex-1 rounded-md border border-[#f5f0e6]/15 bg-[#151a24] px-3 py-2 text-sm text-[#f5f0e6] placeholder:text-[#7f796c] focus:border-[#d4a853] focus:outline-none"
          />
          <button
            type="submit"
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-md bg-[#d4a853] px-4 py-2 text-xs font-semibold text-[#0e1117] hover:bg-[#e2bc6f]"
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            <span>Create Profile</span>
          </button>
        </form>
      </section>
    </main>
  );
}

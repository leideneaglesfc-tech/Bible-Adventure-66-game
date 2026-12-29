import { FormEvent, useEffect, useState } from 'react';
import {
  Check,
  Cloud,
  CloudOff,
  Download,
  Gamepad2,
  Loader2,
  LogOut,
  Plus,
  RefreshCw,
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
import {
  LOCAL_MALE_VOICES,
  NarrationState,
  NarratorVoice,
  narrationManager,
} from '../utils/narration';
import { BadgesShowcase } from './BadgesShowcase';
import { SoundscapeSettingsPanel } from './SoundscapeControl';

export type CloudSyncStatus = 'offline' | 'connecting' | 'syncing' | 'synced' | 'error';

export interface CloudAccountInfo {
  uid: string;
  email: string | null;
  displayName: string | null;
  photoURL: string | null;
}

interface ProfilePanelProps {
  profiles: PlayerProfile[];
  activeProfile: PlayerProfile;
  cloudUser: CloudAccountInfo | null;
  syncStatus: CloudSyncStatus;
  syncError: string | null;
  lastSyncedAt: string | null;
  onSignInGoogle: () => void;
  onSignOutGoogle: () => void;
  onSyncNow: () => void;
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
  cloudUser,
  syncStatus,
  syncError,
  lastSyncedAt,
  onSignInGoogle,
  onSignOutGoogle,
  onSyncNow,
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
  const [narrationState, setNarrationState] = useState<NarrationState>(() =>
    narrationManager.getState()
  );

  useEffect(() => {
    return narrationManager.subscribe(setNarrationState);
  }, []);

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
        <p className="text-xs text-[#d4a853]">
          {cloudUser ? 'Cloud Account Sync Enabled' : 'Saved Locally on This Device'}
        </p>
        <h1 className="font-display mt-1 text-3xl font-semibold text-[#f5f0e6] sm:text-4xl">
          Player Profiles & Controls
        </h1>
      </div>

      {/* Cross-Device Cloud Sync (1 Google Account) */}
      <section
        id="cloud-sync-section"
        className={`mt-6 rounded-xl border p-5 sm:p-6 ${
          cloudUser
            ? 'border-[#8cb373]/40 bg-[#131b17]'
            : 'border-[#d4a853]/35 bg-[#181610]'
        }`}
      >
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-start gap-3.5">
            <div
              className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border ${
                cloudUser
                  ? 'border-[#8cb373]/45 bg-[#8cb373]/15 text-[#8cb373]'
                  : 'border-[#d4a853]/45 bg-[#d4a853]/15 text-[#d4a853]'
              }`}
            >
              {syncStatus === 'connecting' || syncStatus === 'syncing' ? (
                <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />
              ) : cloudUser ? (
                <Cloud className="h-5 w-5" aria-hidden="true" />
              ) : (
                <CloudOff className="h-5 w-5" aria-hidden="true" />
              )}
            </div>
            <div>
              <h2 className="font-display text-lg font-semibold text-[#f5f0e6]">
                {cloudUser
                  ? 'Linked Across Devices'
                  : 'Link Progress Across Devices'}
              </h2>
              {cloudUser ? (
                <p className="mt-0.5 text-xs text-[#c7c0b2]">
                  Signed in as <span className="font-medium text-[#f5f0e6]">{cloudUser.email || cloudUser.displayName || 'Google Account'}</span>
                  {syncStatus === 'syncing'
                    ? ' · Syncing progress…'
                    : lastSyncedAt
                    ? ` · Synced ${lastSyncedAt}`
                    : ' · Live sync active'}
                </p>
              ) : (
                <p className="mt-0.5 max-w-md text-xs leading-relaxed text-[#c7c0b2]">
                  Sign in with one Google account to keep your unlocked chapters, quiz scores, badges, hidden relics, and saved notes synced across PC and phone. Your current local progress merges automatically.
                </p>
              )}
              {syncError && (
                <p className="mt-2 text-xs text-[#df7a7a]">{syncError}</p>
              )}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {cloudUser ? (
              <>
                <button
                  type="button"
                  onClick={onSyncNow}
                  disabled={syncStatus === 'syncing' || syncStatus === 'connecting'}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-[#f5f0e6]/20 bg-[#0e1117] px-3.5 py-2 text-xs font-medium text-[#f5f0e6] transition-colors hover:border-[#d4a853] disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Sync Now</span>
                </button>
                <button
                  type="button"
                  onClick={onSignOutGoogle}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-[#f5f0e6]/15 bg-[#0e1117] px-3.5 py-2 text-xs font-medium text-[#d9d2c4] transition-colors hover:border-[#b95757] hover:text-[#df7a7a]"
                >
                  <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Sign Out</span>
                </button>
              </>
            ) : (
              <button
                type="button"
                onClick={onSignInGoogle}
                disabled={syncStatus === 'connecting'}
                className="inline-flex cursor-pointer items-center gap-2 rounded-md bg-[#d4a853] px-4 py-2.5 text-xs font-semibold text-[#0e1117] transition-colors hover:bg-[#e2bc6f] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {syncStatus === 'connecting' ? (
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                ) : (
                  <Cloud className="h-4 w-4" aria-hidden="true" />
                )}
                <span>{syncStatus === 'connecting' ? 'Signing in…' : 'Sign in with Google'}</span>
              </button>
            )}
          </div>
        </div>
      </section>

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

      {/* Badges & Achievements Showcase */}
      <BadgesShowcase profile={activeProfile} />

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

      {/* Ambient Background Soundscapes */}
      <section className="mt-6 rounded-xl border border-[#f5f0e6]/10 bg-[#151a24] p-5 sm:p-6">
        <SoundscapeSettingsPanel />
      </section>

      {/* Offline Kokoro-82M Neural Male Voices Pack */}
      <section className="mt-6 rounded-xl border border-[#f5f0e6]/10 bg-[#151a24] p-5 sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="max-w-xl">
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="font-display text-lg font-semibold text-[#f5f0e6]">
                Kokoro-82M Male Voices (Offline &amp; Unlimited)
              </h2>
              {narrationState.localModelReady && (
                <span className="inline-flex items-center gap-1 rounded border border-[#8cb373]/40 bg-[#131b17] px-2 py-0.5 text-[11px] font-medium text-[#8cb373]">
                  <Check className="h-3 w-3" aria-hidden="true" />
                  <span>Downloaded</span>
                </span>
              )}
            </div>
            <p className="mt-1 text-xs leading-relaxed text-[#b5ae9e]">
              One-time download (~92 MB model + runtime) saved in your browser for unlimited, zero-limit narration across all 66 books. Includes all four male storyteller voices: George, Michael, Fenrir Local, and Adam.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {narrationState.modelProgress !== null ? (
              <span className="inline-flex items-center gap-2 rounded-md border border-[#d4a853]/35 bg-[#1a1711] px-3.5 py-2 text-xs font-semibold text-[#d4a853] tabular-nums">
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                <span>Downloading… {narrationState.modelProgress}%</span>
              </span>
            ) : narrationState.localModelReady ? (
              <button
                type="button"
                onClick={() => void narrationManager.preloadLocalVoices(true)}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-[#f5f0e6]/20 bg-[#0e1117] px-3.5 py-2 text-xs font-medium text-[#d9d2c4] transition-colors hover:border-[#d4a853] hover:text-[#f5f0e6]"
              >
                <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Re-download / Verify</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={() => void narrationManager.preloadLocalVoices()}
                className="inline-flex cursor-pointer items-center gap-2 rounded-md bg-[#d4a853] px-4 py-2 text-xs font-semibold text-[#0e1117] transition-colors hover:bg-[#e2bc6f]"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Download Voices (~92 MB)</span>
              </button>
            )}
          </div>
        </div>

        {narrationState.modelProgress !== null && (
          <div className="mt-4 rounded-md border border-[#d4a853]/30 bg-[#1a1711] px-3.5 py-2.5">
            <div className="flex items-center justify-between text-xs text-[#e6dfd3] tabular-nums">
              <span>{narrationState.modelStatus || 'Downloading Kokoro-82M voice model…'}</span>
              <span className="text-[#d4a853]">{narrationState.modelProgress}%</span>
            </div>
            <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[#0e1117]">
              <div
                className="h-full bg-[#d4a853] transition-[width] duration-200"
                style={{ width: `${narrationState.modelProgress}%` }}
              />
            </div>
          </div>
        )}

        {narrationState.modelError && narrationState.modelProgress === null && (
          <p className="mt-3 rounded-md border border-[#b95757]/50 bg-[#2a1717] px-3 py-2 text-xs text-[#f0b4b4]">
            {narrationState.modelError}
          </p>
        )}

        <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
          {LOCAL_MALE_VOICES.map((v) => {
            const active = narrationState.voice === v.id;
            return (
              <button
                key={v.id}
                type="button"
                onClick={() => narrationManager.setVoice(v.id as NarratorVoice)}
                className={`cursor-pointer rounded-lg border px-3 py-2.5 text-left transition-colors ${
                  active
                    ? 'border-[#d4a853] bg-[#1f1b12]'
                    : 'border-[#f5f0e6]/12 bg-[#0e1117] hover:border-[#d4a853]/60'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-[#f5f0e6]">{v.label}</span>
                  {active && <Check className="h-3.5 w-3.5 text-[#d4a853]" aria-hidden="true" />}
                </div>
                <p className="mt-0.5 text-[11px] text-[#b5ae9e]">{v.description}</p>
              </button>
            );
          })}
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

      {/* Developer Credits */}
      <section className="mt-6 rounded-xl border border-[#f5f0e6]/10 bg-[#151a24] p-5 sm:p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            <img
              src="/assets/aistudio/UbiTek_logo_c9d4e7bd.png"
              alt="UbiTek Consultants logo"
              className="h-16 w-16 shrink-0 rounded-lg border border-[#3aa6ff]/40 bg-[#05080f] object-contain p-1 sm:h-20 sm:w-20"
            />
            <div>
              <p className="text-[11px] font-medium uppercase tracking-wider text-[#d4a853]">
                About the Developer
              </p>
              <h2 className="font-display text-lg font-semibold text-[#f5f0e6]">
                UbiTek Consultants
              </h2>
              <p className="mt-0.5 text-xs text-[#b5ae9e]">
                Software &amp; Game Development · CCTV &amp; Network Installation
              </p>
              <p className="mt-0.5 text-[11px] italic text-[#9eb4cc]">
                Your Trusted Technology Partner
              </p>
            </div>
          </div>

          <div className="space-y-1 text-xs text-[#d9d2c4]">
            <p>
              <span className="text-[#b5ae9e]">Founder:</span>{' '}
              <span className="font-medium text-[#f5f0e6]">Jermaine Nehemia</span>
            </p>
            <p>
              <span className="text-[#b5ae9e]">Cell:</span>{' '}
              <a href="tel:0699301067" className="hover:text-[#d4a853]">
                069 930 1067
              </a>
            </p>
            <p>
              <span className="text-[#b5ae9e]">Email:</span>{' '}
              <a href="mailto:nehemiajermaine@outlook.com" className="hover:text-[#d4a853]">
                nehemiajermaine@outlook.com
              </a>
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}

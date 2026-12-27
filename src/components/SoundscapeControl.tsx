import { useEffect, useRef, useState } from 'react';
import {
  Bird,
  Check,
  CloudRain,
  Moon,
  Sparkles,
  VolumeX,
  Waves,
  Wind,
  X,
} from 'lucide-react';
import {
  SOUNDSCAPE_OPTIONS,
  SoundscapeId,
  SoundscapeState,
  ambientSoundscapes,
} from '../utils/ambientSoundscapes';

function getSoundscapeIcon(id: SoundscapeId) {
  switch (id) {
    case 'gentle_rain':
      return CloudRain;
    case 'wilderness_winds':
      return Wind;
    case 'sanctuary_echoes':
      return Sparkles;
    case 'river_jordan':
      return Waves;
    case 'evening_crickets':
      return Moon;
    case 'dawn_birds':
      return Bird;
    default:
      return VolumeX;
  }
}

export function SoundscapeSettingsPanel() {
  const [state, setState] = useState<SoundscapeState>(() => ambientSoundscapes.getState());

  useEffect(() => {
    return ambientSoundscapes.subscribe(setState);
  }, []);

  const pct = Math.round(state.volume * 100);

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="text-sm font-semibold text-[#f5f0e6]">
            Ambient Background Soundscape
          </h3>
          <p className="mt-0.5 text-xs text-[#b5ae9e]">
            Generated live in your browser with zero downloads. Automatically softens while the narrator speaks.
          </p>
        </div>
        <span className="text-[11px] font-medium text-[#d4a853] tabular-nums">
          {state.activeId === 'off' ? 'Off' : `${pct}% Volume`}
        </span>
      </div>

      <div className="mt-3.5 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-4">
        {SOUNDSCAPE_OPTIONS.map((opt) => {
          const Icon = getSoundscapeIcon(opt.id);
          const active = state.activeId === opt.id;
          return (
            <button
              key={opt.id}
              type="button"
              onClick={() => ambientSoundscapes.setSoundscape(opt.id)}
              className={`cursor-pointer rounded-lg border px-3 py-2.5 text-left transition-colors ${
                active
                  ? 'border-[#d4a853] bg-[#1f1b12]'
                  : 'border-[#f5f0e6]/12 bg-[#0e1117] hover:border-[#d4a853]/60'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#f5f0e6]">
                  <Icon
                    className={`h-3.5 w-3.5 ${active ? 'text-[#d4a853]' : 'text-[#b5ae9e]'}`}
                    aria-hidden="true"
                  />
                  <span>{opt.label}</span>
                </span>
                {active && <Check className="h-3.5 w-3.5 text-[#d4a853]" aria-hidden="true" />}
              </div>
              <p className="mt-1 text-[11px] text-[#b5ae9e]">{opt.description}</p>
            </button>
          );
        })}
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-3">
        <label
          htmlFor="ambient-volume-slider"
          className="text-xs font-medium text-[#d9d2c4] whitespace-nowrap"
        >
          Ambient Volume
        </label>
        <input
          id="ambient-volume-slider"
          type="range"
          min={0}
          max={100}
          step={1}
          value={pct}
          disabled={state.activeId === 'off'}
          onChange={(e) => ambientSoundscapes.setVolume(Number(e.target.value) / 100)}
          className="h-1.5 min-w-[160px] flex-1 cursor-pointer accent-[#d4a853] disabled:cursor-not-allowed disabled:opacity-40"
        />
        <span className="w-10 text-right text-xs text-[#b5ae9e] tabular-nums">{pct}%</span>
      </div>

      {!state.soundEnabled && state.activeId !== 'off' && (
        <p className="mt-2 text-[11px] text-[#d4a853]">
          Turn Sound On above to hear your selected ambient soundscape.
        </p>
      )}
    </div>
  );
}

/** Compact HUD button & popover menu for switching soundscapes right inside the 3D chapter world. */
export function SoundscapeHudButton() {
  const [open, setOpen] = useState(false);
  const [state, setState] = useState<SoundscapeState>(() => ambientSoundscapes.getState());
  const wrapperRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    return ambientSoundscapes.subscribe(setState);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onOutside = (e: PointerEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    window.addEventListener('pointerdown', onOutside);
    return () => window.removeEventListener('pointerdown', onOutside);
  }, [open]);

  const ActiveIcon = getSoundscapeIcon(state.activeId);
  const pct = Math.round(state.volume * 100);

  return (
    <div ref={wrapperRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className={`inline-flex cursor-pointer items-center gap-1 rounded px-2 py-1 text-xs transition-colors ${
          state.activeId !== 'off' && state.soundEnabled
            ? 'bg-[#201c13] text-[#e7c57a] hover:bg-[#2a2417]'
            : 'text-[#d9d2c4] hover:bg-[#1c2230]'
        }`}
        aria-label="Ambient soundscape settings"
        title="Ambient soundscape"
      >
        <ActiveIcon
          className={`h-3.5 w-3.5 ${
            state.activeId !== 'off' && state.soundEnabled ? 'text-[#d4a853]' : 'text-[#b5ae9e]'
          }`}
          aria-hidden="true"
        />
        <span className="hidden md:inline">
          {SOUNDSCAPE_OPTIONS.find((o) => o.id === state.activeId)?.label ?? 'Ambience'}
        </span>
      </button>

      {open && (
        <div className="absolute right-0 top-10 z-50 w-64 rounded-lg border border-[#d4a853]/35 bg-[#0e1117]/96 p-3 shadow-xl">
          <div className="flex items-center justify-between pb-2">
            <span className="text-xs font-semibold text-[#f5f0e6]">Ambient Soundscape</span>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="cursor-pointer rounded p-0.5 text-[#b5ae9e] hover:text-[#f5f0e6]"
              aria-label="Close ambient menu"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
          <div className="space-y-1">
            {SOUNDSCAPE_OPTIONS.map((opt) => {
              const Icon = getSoundscapeIcon(opt.id);
              const active = state.activeId === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => ambientSoundscapes.setSoundscape(opt.id)}
                  className={`flex w-full cursor-pointer items-center justify-between rounded px-2.5 py-1.5 text-left text-xs transition-colors ${
                    active
                      ? 'bg-[#241f14] font-semibold text-[#d4a853]'
                      : 'text-[#d9d2c4] hover:bg-[#171c28]'
                  }`}
                >
                  <span className="inline-flex items-center gap-2">
                    <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{opt.label}</span>
                  </span>
                  {active && <Check className="h-3.5 w-3.5" aria-hidden="true" />}
                </button>
              );
            })}
          </div>

          <div className="mt-3 border-t border-[#f5f0e6]/10 pt-2.5">
            <div className="mb-1 flex items-center justify-between text-[11px] text-[#b5ae9e] tabular-nums">
              <span>Volume</span>
              <span>{pct}%</span>
            </div>
            <input
              type="range"
              min={0}
              max={100}
              step={1}
              value={pct}
              disabled={state.activeId === 'off'}
              onChange={(e) => ambientSoundscapes.setVolume(Number(e.target.value) / 100)}
              className="h-1.5 w-full cursor-pointer accent-[#d4a853] disabled:opacity-40"
            />
          </div>
        </div>
      )}
    </div>
  );
}

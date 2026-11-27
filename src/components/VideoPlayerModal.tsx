import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Minimize2,
  Pause,
  Play,
  RotateCcw,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { VIDEO_PROJECTS, type VideoProject } from '../data/portfolioData';

interface VideoPlayerModalProps {
  project: VideoProject | null;
  onClose: () => void;
  onSelectProject: (project: VideoProject) => void;
}

function formatTime(seconds: number): string {
  const safe = Math.max(0, Math.floor(seconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

function getYouTubeEmbedUrl(rawUrl?: string): string | null {
  if (!rawUrl) return null;
  const match = rawUrl.match(
    /(?:youtu\.be\/|youtube\.com\/(?:embed\/|v\/|watch\?v=|shorts\/))([a-zA-Z0-9_-]{11})/
  );
  const id = match ? match[1] : rawUrl.length === 11 ? rawUrl : null;
  return id ? `https://www.youtube.com/embed/${id}?autoplay=1&rel=0` : null;
}

function getVimeoEmbedUrl(rawUrl?: string): string | null {
  if (!rawUrl) return null;
  const match = rawUrl.match(/vimeo\.com\/(?:video\/)?(\d+)/);
  const id = match ? match[1] : /^\d+$/.test(rawUrl) ? rawUrl : null;
  return id ? `https://player.vimeo.com/video/${id}?autoplay=1` : null;
}

export function VideoPlayerModal({
  project,
  onClose,
  onSelectProject,
}: VideoPlayerModalProps) {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const gainNodeRef = useRef<GainNode | null>(null);

  const [isPlaying, setIsPlaying] = useState(true);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(45);
  const [volume, setVolume] = useState(0.7);
  const [isMuted, setIsMuted] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [mp4Fallback, setMp4Fallback] = useState(false);

  const currentIndex = project
    ? VIDEO_PROJECTS.findIndex((item) => item.id === project.id)
    : -1;

  const stopAmbientAudio = useCallback(() => {
    if (audioCtxRef.current) {
      audioCtxRef.current.close().catch(() => {});
      audioCtxRef.current = null;
      gainNodeRef.current = null;
    }
  }, []);

  const ensureAmbientAudio = useCallback(
    (vol: number, muted: boolean) => {
      if (muted || vol <= 0) {
        if (gainNodeRef.current && audioCtxRef.current) {
          gainNodeRef.current.gain.setTargetAtTime(0, audioCtxRef.current.currentTime, 0.08);
        }
        return;
      }
      try {
        if (!audioCtxRef.current) {
          const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
          if (!AudioCtx) return;
          const ctx = new AudioCtx();
          const gain = ctx.createGain();
          gain.gain.value = 0;

          const osc1 = ctx.createOscillator();
          const osc2 = ctx.createOscillator();
          const filter = ctx.createBiquadFilter();

          osc1.type = 'sine';
          osc1.frequency.value = 82.41; // Warm cinematic E2 sub drone
          osc2.type = 'triangle';
          osc2.frequency.value = 123.47; // Fifth B2 harmonic

          filter.type = 'lowpass';
          filter.frequency.value = 260;

          osc1.connect(filter);
          osc2.connect(filter);
          filter.connect(gain);
          gain.connect(ctx.destination);

          osc1.start();
          osc2.start();

          audioCtxRef.current = ctx;
          gainNodeRef.current = gain;
        }
        if (audioCtxRef.current.state === 'suspended') {
          audioCtxRef.current.resume().catch(() => {});
        }
        if (gainNodeRef.current) {
          gainNodeRef.current.gain.setTargetAtTime(
            vol * 0.045,
            audioCtxRef.current.currentTime,
            0.12
          );
        }
      } catch {
        // Ignore browser autoplay audio restrictions quietly
      }
    },
    []
  );

  // Reset playback state when switching project
  useEffect(() => {
    if (!project) {
      stopAmbientAudio();
      return;
    }
    setCurrentTime(0);
    setDuration(project.durationSeconds);
    setIsPlaying(true);
    setMp4Fallback(false);
    setIsMuted(true);
    stopAmbientAudio();
  }, [project, stopAmbientAudio]);

  // Body scroll lock & Escape / Arrow keyboard shortcuts
  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === ' ' && document.activeElement?.tagName !== 'BUTTON') {
        event.preventDefault();
        setIsPlaying((prev) => !prev);
      }
    };

    const handleFullscreenChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };

    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('fullscreenchange', handleFullscreenChange);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('fullscreenchange', handleFullscreenChange);
      stopAmbientAudio();
    };
  }, [project, onClose, stopAmbientAudio]);

  const isNativeMp4 =
    project?.videoSource.type === 'mp4' && Boolean(project.videoSource.url) && !mp4Fallback;
  const youtubeUrl =
    project?.videoSource.type === 'youtube'
      ? getYouTubeEmbedUrl(project.videoSource.url)
      : null;
  const vimeoUrl =
    project?.videoSource.type === 'vimeo'
      ? getVimeoEmbedUrl(project.videoSource.url)
      : null;
  const isPreviewMode = !isNativeMp4 && !youtubeUrl && !vimeoUrl;

  // Timer loop for interactive cinematic preview mode
  useEffect(() => {
    if (!project || !isPreviewMode) return;

    if (isPlaying) {
      ensureAmbientAudio(volume, isMuted);
    } else if (gainNodeRef.current && audioCtxRef.current) {
      gainNodeRef.current.gain.setTargetAtTime(0, audioCtxRef.current.currentTime, 0.08);
    }

    if (!isPlaying) return;

    const interval = window.setInterval(() => {
      setCurrentTime((prev) => {
        if (prev + 0.1 >= duration) {
          setIsPlaying(false);
          return duration;
        }
        return prev + 0.1;
      });
    }, 100);

    return () => window.clearInterval(interval);
  }, [project, isPreviewMode, isPlaying, duration, volume, isMuted, ensureAmbientAudio]);

  // Sync native HTML5 video play/pause & volume
  useEffect(() => {
    if (!isNativeMp4 || !videoRef.current) return;
    const video = videoRef.current;
    video.volume = volume;
    video.muted = isMuted;
    if (isPlaying) {
      video.play().catch(() => {});
    } else {
      video.pause();
    }
  }, [isNativeMp4, isPlaying, volume, isMuted]);

  if (!project) return null;

  const isPortrait = project.aspectRatio === '9:16';
  const progressPercent = duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;

  // Dynamic gentle camera motion for interactive preview frame
  const motionScale = 1 + (progressPercent / 100) * 0.12;
  const motionTranslateX = -2 + (progressPercent / 100) * 4;

  const handleTogglePlay = () => {
    if (currentTime >= duration) {
      setCurrentTime(0);
      if (isNativeMp4 && videoRef.current) {
        videoRef.current.currentTime = 0;
      }
      setIsPlaying(true);
      return;
    }
    setIsPlaying((prev) => !prev);
  };

  const handleSeek = (event: React.ChangeEvent<HTMLInputElement>) => {
    const nextTime = Number(event.target.value);
    setCurrentTime(nextTime);
    if (isNativeMp4 && videoRef.current) {
      videoRef.current.currentTime = nextTime;
    }
  };

  const handleVolumeChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const nextVol = Number(event.target.value);
    setVolume(nextVol);
    const mutedNext = nextVol === 0;
    setIsMuted(mutedNext);
    if (isPreviewMode && isPlaying) {
      ensureAmbientAudio(nextVol, mutedNext);
    }
  };

  const handleToggleMute = () => {
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    if (nextMuted === false && volume === 0) {
      setVolume(0.6);
      if (isPreviewMode && isPlaying) ensureAmbientAudio(0.6, false);
    } else if (isPreviewMode && isPlaying) {
      ensureAmbientAudio(volume, nextMuted);
    }
  };

  const handleToggleFullscreen = async () => {
    const el = stageRef.current;
    if (!el) return;
    try {
      if (!document.fullscreenElement) {
        await el.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      // Fallback safely if fullscreen is restricted by iframe permissions
    }
  };

  const handlePrevProject = () => {
    const prevIdx = (currentIndex - 1 + VIDEO_PROJECTS.length) % VIDEO_PROJECTS.length;
    onSelectProject(VIDEO_PROJECTS[prevIdx]);
  };

  const handleNextProject = () => {
    const nextIdx = (currentIndex + 1) % VIDEO_PROJECTS.length;
    onSelectProject(VIDEO_PROJECTS[nextIdx]);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="video-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#040B14]/90 p-3 sm:p-6 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[94vh] w-full max-w-[980px] flex-col overflow-hidden rounded-2xl border border-[#233449] bg-[#0B1A2A] shadow-[0_24px_80px_rgba(0,0,0,0.75)]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Top Header */}
        <div className="flex items-center justify-between gap-4 border-b border-[#233449] px-5 py-3.5 sm:px-6">
          <div className="min-w-0">
            <p className="text-[12px] font-medium text-[#087FEA]">
              {project.categoryLabel} · {project.aspectRatio} · {project.year}
            </p>
            <h3
              id="video-modal-title"
              className="truncate text-[16px] sm:text-[18px] font-bold text-[#F5F7FA]"
            >
              {project.title}
            </h3>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handlePrevProject}
              aria-label="Proyek sebelumnya"
              className="flex h-9 w-9 items-center justify-center rounded-md border border-[#233449] bg-[#101F30] text-[#AAB6C5] transition-colors hover:border-[#087FEA] hover:text-[#F5F7FA] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#087FEA]"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={handleNextProject}
              aria-label="Proyek berikutnya"
              className="flex h-9 w-9 items-center justify-center rounded-md border border-[#233449] bg-[#101F30] text-[#AAB6C5] transition-colors hover:border-[#087FEA] hover:text-[#F5F7FA] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#087FEA]"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Tutup pemutar video"
              className="ml-1 flex h-9 w-9 items-center justify-center rounded-md border border-[#233449] bg-[#101F30] text-[#F5F7FA] transition-colors hover:border-[#087FEA] hover:bg-[#087FEA] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1595FF]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Video Stage (Adapts Cleanly to Landscape 16:9 and Portrait 9:16) */}
        <div
          ref={stageRef}
          className="relative flex items-center justify-center bg-[#040B14] px-3 py-3 sm:px-5 sm:py-4"
        >
          <div
            className={`relative overflow-hidden rounded-lg bg-[#071321] border border-[#233449]/70 ${
              isPortrait
                ? 'aspect-[9/16] h-[54vh] max-h-[540px] w-auto'
                : 'aspect-video w-full max-h-[58vh]'
            }`}
          >
            {/* 1. YouTube Source */}
            {youtubeUrl && (
              <iframe
                src={youtubeUrl}
                title={project.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
                allowFullScreen
                className="h-full w-full border-0"
              />
            )}

            {/* 2. Vimeo Source */}
            {vimeoUrl && (
              <iframe
                src={vimeoUrl}
                title={project.title}
                allow="autoplay; fullscreen; picture-in-picture"
                allowFullScreen
                className="h-full w-full border-0"
              />
            )}

            {/* 3. Direct MP4 Source */}
            {isNativeMp4 && (
              <video
                ref={videoRef}
                src={project.videoSource.url}
                poster={project.thumbnail}
                playsInline
                onLoadedMetadata={(e) => {
                  const vid = e.currentTarget;
                  if (Number.isFinite(vid.duration) && vid.duration > 0) {
                    setDuration(vid.duration);
                  }
                }}
                onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
                onEnded={() => setIsPlaying(false)}
                onError={() => setMp4Fallback(true)}
                onClick={handleTogglePlay}
                className="h-full w-full object-cover cursor-pointer"
              />
            )}

            {/* 4. Interactive Cinematic Preview Mode */}
            {isPreviewMode && (
              <div
                onClick={handleTogglePlay}
                className="relative h-full w-full cursor-pointer select-none overflow-hidden"
              >
                <img
                  src={project.thumbnail}
                  alt={project.title}
                  referrerPolicy="no-referrer"
                  style={{
                    transform: `scale(${motionScale.toFixed(4)}) translate3d(${motionTranslateX.toFixed(2)}%, 0, 0)`,
                    transition: isPlaying ? 'transform 120ms linear' : 'transform 200ms ease-out',
                  }}
                  className="h-full w-full object-cover"
                />

                {/* Subtle cinematic vignette */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#040B14]/85 via-transparent to-[#040B14]/35"
                />

                {/* Center Play / Replay Overlay when paused */}
                {!isPlaying && (
                  <div className="absolute inset-0 flex items-center justify-center bg-[#040B14]/35">
                    <span className="flex h-16 w-16 items-center justify-center rounded-full bg-[#087FEA] text-[#F5F7FA] shadow-[0_8px_30px_rgba(8,127,234,0.45)] transition-transform hover:scale-105">
                      {currentTime >= duration ? (
                        <RotateCcw className="h-6 w-6" />
                      ) : (
                        <Play className="ml-0.5 h-6 w-6 fill-current" />
                      )}
                    </span>
                  </div>
                )}

                {/* Subtle Preview Caption */}
                <div className="pointer-events-none absolute left-3 top-3 rounded bg-[#071321]/80 px-2.5 py-1 text-[11px] font-medium text-[#AAB6C5] backdrop-blur-sm">
                  Pratinjau Sinematik · Siap dihubungkan ke MP4 / YouTube / Vimeo
                </div>
              </div>
            )}

            {/* Custom Video Player Control Bar (for MP4 & Interactive Preview) */}
            {(isNativeMp4 || isPreviewMode) && (
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#040B14]/95 via-[#040B14]/80 to-transparent px-3.5 pb-3 pt-8">
                {/* Seekable Timeline */}
                <div className="flex items-center gap-3">
                  <input
                    type="range"
                    min={0}
                    max={duration}
                    step={0.1}
                    value={currentTime}
                    onChange={handleSeek}
                    aria-label="Posisi waktu video"
                    className="h-1.5 w-full cursor-pointer appearance-none rounded-full bg-[#233449] accent-[#087FEA]"
                  />
                </div>

                {/* Controls Row */}
                <div className="mt-2.5 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={handleTogglePlay}
                      aria-label={isPlaying ? 'Jeda video' : 'Putar video'}
                      className="flex h-9 w-9 items-center justify-center rounded-md bg-[#087FEA] text-[#F5F7FA] transition-colors hover:bg-[#1595FF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1595FF]"
                    >
                      {isPlaying ? (
                        <Pause className="h-4 w-4 fill-current" />
                      ) : (
                        <Play className="ml-0.5 h-4 w-4 fill-current" />
                      )}
                    </button>

                    <span className="font-mono text-[12px] tabular-nums text-[#F5F7FA] whitespace-nowrap">
                      {formatTime(currentTime)}{' '}
                      <span className="text-[#AAB6C5]">/ {formatTime(duration)}</span>
                    </span>
                  </div>

                  <div className="flex items-center gap-2.5">
                    <button
                      type="button"
                      onClick={handleToggleMute}
                      aria-label={isMuted ? 'Aktifkan suara' : 'Bisukan suara'}
                      className="flex h-8 w-8 items-center justify-center rounded text-[#F5F7FA] transition-colors hover:text-[#1595FF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#087FEA]"
                    >
                      {isMuted || volume === 0 ? (
                        <VolumeX className="h-4 w-4" />
                      ) : (
                        <Volume2 className="h-4 w-4" />
                      )}
                    </button>

                    <input
                      type="range"
                      min={0}
                      max={1}
                      step={0.05}
                      value={isMuted ? 0 : volume}
                      onChange={handleVolumeChange}
                      aria-label="Kontrol volume"
                      className="hidden sm:block h-1 w-20 cursor-pointer appearance-none rounded-full bg-[#233449] accent-[#087FEA]"
                    />

                    <button
                      type="button"
                      onClick={handleToggleFullscreen}
                      aria-label={isFullscreen ? 'Keluar layar penuh' : 'Layar penuh'}
                      className="flex h-8 w-8 items-center justify-center rounded text-[#F5F7FA] transition-colors hover:text-[#1595FF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#087FEA]"
                    >
                      {isFullscreen ? (
                        <Minimize2 className="h-4 w-4" />
                      ) : (
                        <Maximize2 className="h-4 w-4" />
                      )}
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Project Metadata Footer */}
        <div className="overflow-y-auto border-t border-[#233449] bg-[#101F30] px-5 py-4 sm:px-6">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
            <div className="max-w-[650px]">
              <p className="text-[14px] leading-relaxed text-[#F5F7FA]/90">
                {project.description}
              </p>
              <p className="mt-1.5 text-[13px] leading-relaxed text-[#AAB6C5]">
                {project.directorNotes}
              </p>
            </div>
            <div className="shrink-0 sm:text-right">
              <p className="text-[12px] font-medium text-[#AAB6C5]">
                Klien: <span className="text-[#F5F7FA]">{project.client}</span>
              </p>
              <p className="mt-1 text-[12.5px] font-semibold text-[#087FEA]">
                {project.aiTools.join(' / ')}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

import { useEffect, useRef, useState } from "react";

import { MUX_HLS_URL, MUX_POSTER_URL } from "@/lib/coldclips-content";

import "video.js/dist/video-js.css";

type VHSRepresentation = {
  width: number;
  height: number;
  enabled: (enabled?: boolean) => boolean;
};

type QualityOption = {
  height: number;
  representations: VHSRepresentation[];
};

type VideoQualityTech = {
  vhs?: {
    representations?: () => VHSRepresentation[];
  };
};

export function MuxVideoPlayer() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const representationsRef = useRef<VHSRepresentation[]>([]);
  const [qualityOptions, setQualityOptions] = useState<QualityOption[]>([]);
  const [selectedQuality, setSelectedQuality] = useState<"auto" | number>("auto");

  useEffect(() => {
    const videoElement = videoRef.current;
    if (!videoElement) return;

    let disposed = false;
    let player:
      | {
          dispose: () => void;
          on: (event: string, listener: () => void) => void;
          tech: (withWarning?: boolean) => unknown;
        }
      | undefined;

    void import("video.js").then(({ default: videojs }) => {
      if (disposed) return;

      player = videojs(videoElement, {
        controls: true,
        autoplay: false,
        muted: false,
        preload: "metadata",
        fluid: false,
        responsive: true,
        aspectRatio: "16:9",
        poster: MUX_POSTER_URL,
        sources: [
          {
            src: MUX_HLS_URL,
            type: "application/x-mpegURL",
          },
        ],
        html5: {
          vhs: {
            // Keep bitrate-based ABR while allowing renditions above the CSS player size.
            limitRenditionByPlayerDimensions: false,
          },
        },
        controlBar: {
          children: [
            "playToggle",
            "durationDisplay",
            "progressControl",
            "subsCapsButton",
            "volumePanel",
            "fullscreenToggle",
          ],
          volumePanel: { inline: false },
          pictureInPictureToggle: false,
        },
      });

      const updateQualityOptions = () => {
        if (!player) return;

        const tech = player.tech(true) as VideoQualityTech | null;
        const representations = tech?.vhs?.representations?.() ?? [];
        representationsRef.current = representations;

        const byHeight = new Map<number, VHSRepresentation[]>();
        for (const representation of representations) {
          const variants = byHeight.get(representation.height) ?? [];
          variants.push(representation);
          byHeight.set(representation.height, variants);
        }

        setQualityOptions(
          [...byHeight.entries()]
            .map(([height, variants]) => ({ height, representations: variants }))
            .sort((a, b) => b.height - a.height),
        );
      };

      player.on("loadedmetadata", updateQualityOptions);
      player.on("loadeddata", updateQualityOptions);
      player.on("playing", updateQualityOptions);
    });

    return () => {
      disposed = true;
      player?.dispose();
      representationsRef.current = [];
    };
  }, []);

  const handleQualityChange = (value: string) => {
    const nextQuality = value === "auto" ? "auto" : Number(value);
    setSelectedQuality(nextQuality);

    for (const representation of representationsRef.current) {
      representation.enabled(nextQuality === "auto" || representation.height === nextQuality);
    }
  };

  return (
    <div className="coldclips-video-frame">
      <video
        ref={videoRef}
        className="video-js vjs-big-play-centered"
        playsInline
        preload="metadata"
        aria-label="COLDCLIPS sales video"
      />
      {qualityOptions.length > 1 && (
        <label className="coldclips-quality-selector">
          <span>Quality</span>
          <select
            aria-label="Video quality"
            value={selectedQuality === "auto" ? "auto" : String(selectedQuality)}
            onChange={(event) => handleQualityChange(event.currentTarget.value)}
          >
            <option value="auto">Auto</option>
            {qualityOptions.map(({ height }) => (
              <option key={height} value={height}>
                {height}p
              </option>
            ))}
          </select>
        </label>
      )}
    </div>
  );
}

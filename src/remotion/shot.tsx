import { AbsoluteFill, Img, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

type ShotProps = {
  src: string;
  kicker: string;
  title: string;
  line: string;
  tint: string;
};

export function Shot({ src, kicker, title, line, tint }: ShotProps) {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const enter = spring({ frame, fps, config: { damping: 16, mass: 0.7 } });
  const scale = interpolate(frame, [0, durationInFrames], [1.04, 1.14], { extrapolateRight: "clamp" });
  const rise = interpolate(enter, [0, 1], [42, 0]);

  return (
    <AbsoluteFill style={{ background: "#082f49", fontFamily: "var(--font-body), sans-serif" }}>
      <Img
        src={src}
        alt=""
        style={{ width: "100%", height: "100%", objectFit: "cover", transform: `scale(${scale})` }}
      />
      <AbsoluteFill style={{ background: `linear-gradient(100deg, ${tint} 8%, transparent 68%)` }} />
      <AbsoluteFill style={{ justifyContent: "flex-end", padding: "64px 72px" }}>
        <div style={{ maxWidth: 820, transform: `translateY(${rise}px)` }}>
          <div style={{ height: 8, width: 84, borderRadius: 99, background: "#fbbf24" }} />
          <p style={{ margin: "18px 0 0", color: "#e0f2fe", fontSize: 24, fontWeight: 650 }}>{kicker}</p>
          <h2
            style={{
              margin: "8px 0 0",
              color: "#ffffff",
              fontFamily: "var(--font-display), var(--font-body), sans-serif",
              fontSize: 72,
              lineHeight: 1.05,
              letterSpacing: "-0.03em",
            }}
          >
            {title}
          </h2>
          <p style={{ margin: "16px 0 0", maxWidth: 640, color: "#f8fafc", fontSize: 30, lineHeight: 1.35 }}>{line}</p>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
}

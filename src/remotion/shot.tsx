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
      <AbsoluteFill style={{ justifyContent: "flex-end", padding: "48px 56px" }}>
        <div
          style={{
            maxWidth: 860,
            transform: `translateY(${rise}px)`,
            padding: "28px 32px",
            borderRadius: 28,
            background: "rgba(255,255,255,0.92)",
            boxShadow: "0 18px 40px rgba(8,30,55,0.28)",
          }}
        >
          <div style={{ height: 8, width: 84, borderRadius: 99, background: "#f59e0b" }} />
          <p style={{ margin: "14px 0 0", color: "#0369a1", fontSize: 22, fontWeight: 700, letterSpacing: "0.04em", textTransform: "uppercase" }}>{kicker}</p>
          <h2
            style={{
              margin: "6px 0 0",
              color: "#0f2744",
              fontFamily: "var(--font-display), var(--font-body), sans-serif",
              fontSize: 46,
              lineHeight: 1.12,
              letterSpacing: "-0.03em",
            }}
          >
            {title}
          </h2>
          <p style={{ margin: "10px 0 0", maxWidth: 640, color: "#1e293b", fontSize: 24, lineHeight: 1.35 }}>{line}</p>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
}

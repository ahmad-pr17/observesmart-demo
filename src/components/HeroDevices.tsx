import { Icon } from "./Icon";

/** Glossy, floating 3D device cluster showing the ObservSMART product UIs. Presentational (CSS-animated). */
export function HeroDevices() {
  return (
    <div className="scene-3d relative mx-auto w-full max-w-[560px]">
      {/* glow behind the devices */}
      <div className="glow-blob glow-anim" style={{ width: 360, height: 360, right: -40, top: -20, background: "radial-gradient(circle, rgba(28,127,196,.7), transparent 70%)" }} />
      <div className="glow-blob glow-anim" style={{ width: 300, height: 300, left: -30, bottom: -30, background: "radial-gradient(circle, rgba(240,130,0,.5), transparent 70%)", animationDelay: "1.5s" }} />

      {/* main device — nurse-station dashboard */}
      <div className="relative z-10 float-slow">
        <div className="tilt3d">
          <div className="device-glass">
            <div className="overflow-hidden rounded-[12px] bg-white">
              {/* title bar */}
              <div className="flex items-center gap-2 border-b border-hairline bg-bg px-3.5 py-2.5">
                <span className="flex gap-1"><span className="h-2 w-2 rounded-full bg-alert/60" /><span className="h-2 w-2 rounded-full bg-brand/60" /><span className="h-2 w-2 rounded-full bg-blue/60" /></span>
                <span className="ml-1 font-mono text-[10px] uppercase tracking-[0.06em] text-muted">Nurse station · Unit A</span>
              </div>
              <div className="p-4">
                {/* compliance */}
                <div className="flex items-end justify-between">
                  <div>
                    <div className="font-mono text-[9px] uppercase tracking-[0.06em] text-muted">On-time compliance</div>
                    <div className="font-mono text-[34px] font-medium leading-none tracking-[-0.02em] text-ink tabular-nums">98.6<span className="text-[0.5em] text-blue">%</span></div>
                  </div>
                  <div className="text-right font-mono text-[10px] text-muted">
                    <div><span className="text-blue-deep">1,204</span> verified</div>
                    <div><span className="text-alert">3</span> missed</div>
                  </div>
                </div>
                {/* patient rows */}
                <div className="mt-3 space-y-1.5">
                  {[
                    { r: "201", n: "Alcott", tone: "bg-blue", t: "Verified 3:31" },
                    { r: "202", n: "Rivera", tone: "bg-blue", t: "Verified 3:44" },
                    { r: "204", n: "Okafor", tone: "bg-alert", t: "Missed", alert: true },
                    { r: "206", n: "Novak", tone: "bg-brand", t: "Due 0:40" },
                  ].map((p) => (
                    <div key={p.r} className={`flex items-center gap-2 rounded-md border px-2.5 py-1.5 ${p.alert ? "border-alert/30 bg-alert/[0.05]" : "border-hairline bg-bg"}`}>
                      <span className={`h-1.5 w-1.5 rounded-full ${p.tone}`} />
                      <span className="text-[11px] font-semibold text-ink">{p.r}</span>
                      <span className="text-[11px] text-muted">{p.n}</span>
                      <span className={`ml-auto font-mono text-[9.5px] ${p.alert ? "text-alert" : "text-muted"}`}>{p.t}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* secondary device — rounding handheld, floating in front */}
      <div className="absolute -bottom-8 -left-2 z-20 w-[190px] float" style={{ animationDelay: "0.8s" }}>
        <div className="tilt3d">
          <div className="device-glass" style={{ borderRadius: 22, padding: 8 }}>
            <div className="overflow-hidden rounded-[16px] bg-white">
              <div className="bg-ink px-3 py-2 text-center font-mono text-[8.5px] uppercase tracking-[0.06em] text-white/70">Rounding · q15</div>
              <div className="p-3">
                <div className="text-[12px] font-bold text-ink">202 · Rivera</div>
                <div className="font-mono text-[8.5px] text-muted">self-harm precaution</div>
                {/* proximity verified pill */}
                <div className="mt-2.5 flex items-center gap-1.5 rounded-md border border-blue/40 bg-blue/[0.08] px-2 py-1.5 font-mono text-[9px] text-blue-deep">
                  <Icon name="check" className="h-3 w-3" /> In range — verified
                </div>
                <div className="mt-2 grid grid-cols-2 gap-1">
                  {["Resting", "Calm"].map((d) => (
                    <span key={d} className="rounded bg-brand/90 py-1 text-center text-[9px] font-semibold text-white">{d}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

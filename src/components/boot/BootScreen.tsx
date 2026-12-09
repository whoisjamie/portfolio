import { useEffect } from "react";
import { CONTENT, type Lang } from "@/constants/translations";
import { useTypewriter } from "@/hooks/useTypewriter";
import { useSound } from "@/hooks/useSound";
import GridBg from "@/components/ui/GridBg";

export default function BootScreen({ lang, onBoot }: { lang: Lang; onBoot: () => void }) {
  const t = CONTENT[lang];
  const visible = useTypewriter(t.boot, 180);
  const { play } = useSound();

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const timer = window.setTimeout(onBoot, reduced ? 0 : 1100);
    return () => window.clearTimeout(timer);
  }, [onBoot]);

  const enter = () => { play("/click1.mp3", 0.18); onBoot(); };
  return <div className="boot-screen">
    <GridBg />
    <div className="boot-content">
      <img src="/favicon.svg" width={76} height={76} alt="" />
      <p className="eyebrow">whoisjamie</p>
      <div className="glass-panel panel-body boot-lines" aria-hidden="true">
        {t.boot.slice(0, visible).map(line => <p key={line}>{line}</p>)}
      </div>
      <p className="sr-only">{t.boot[0]}</p>
      <button className="btn-glow" onClick={enter}>{t.skipBoot} →</button>
    </div>
  </div>;
}

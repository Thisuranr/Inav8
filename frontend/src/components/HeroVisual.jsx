import { SplineScene } from '@/components/ui/splite';

export default function HeroVisual() {
  return (
    <div
      data-testid="hero-visual-container"
      className="relative w-full aspect-[4/3] lg:aspect-square max-h-[520px] rounded-2xl overflow-hidden border border-white/[0.06] bg-[#0a0a0b]"
    >
      <SplineScene
        scene="https://prod.spline.design/kZDDjO5HuC9GJUM2/scene.splinecode"
        className="w-full h-full"
      />
    </div>
  );
}

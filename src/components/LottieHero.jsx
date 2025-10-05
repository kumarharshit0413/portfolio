import Lottie from "lottie-react";
import anim from "../assets/hero.json";

export default function LottieHero() {
  return (
    <div className="w-48 h-48 mx-auto mt-8">
      <Lottie animationData={anim} loop />
    </div>
  );
}

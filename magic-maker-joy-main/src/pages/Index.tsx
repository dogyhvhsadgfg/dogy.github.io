import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import ParticleCanvas from "@/components/ParticleCanvas";
import StartScreen from "@/components/StartScreen";
import ProfileCard from "@/components/ProfileCard";

const Index = () => {
  const [entered, setEntered] = useState(false);

  return (
    <div className="h-screen w-screen overflow-hidden flex items-center justify-center">
      {/* Background */}
      <div className="bg-wrap">
        <img src="/images/background.png" alt="" className="bg-image" />
        <div className="bg-vignette" />
      </div>

      <ParticleCanvas />

      <AnimatePresence>
        {!entered && <StartScreen onEnter={() => setEntered(true)} />}
      </AnimatePresence>

      {entered && (
        <div className="relative z-10 flex items-center justify-center w-full">
          <ProfileCard audioAutoPlay={true} />
        </div>
      )}
    </div>
  );
};

export default Index;

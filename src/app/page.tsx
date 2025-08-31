'use client';
import React, { useEffect } from "react";
import { useAnimate } from "motion/react";


const initialGlow = {
  width: 0,
  left: '50%',
  top: '0%',
  transform: "translateX(-50%)",
};

export default function Page() {
  const [start, setStart] = React.useState(false);
  const [scope, animate] = useAnimate();

  const startAnimating = async () => {
    animate(".loader", { '--size1': ['200px', '400px', '200px'] }, { duration: 1.5, repeat: 4, ease: 'circInOut' });
    animate(".glow1", { width: [100, 200, 100] }, { duration: 1.5, repeat: 4, ease: 'circInOut' });
    await animate(".glow2", { width: [100, 200, 100] }, { duration: 1.5, repeat: 4, ease: 'easeInOut' });
    await animate(".loader", { '--size1': '200px', '--size2': '200px', }, { duration: 0.1, ease: 'easeIn' });
    animate(".glow1", { left: '0%', x: '0%' }, { duration: 0.15, ease: 'easeInOut' });
    animate(".glow2", { left: 'auto', right: '0%', x: '0%' }, { duration: 0.15, ease: 'easeInOut' });
    await animate(".loader", { '--xleft': '0%', '--xright': '100%', }, { duration: 0.15, ease: 'easeInOut' });
    animate(".glow1", { top: '50%' }, { duration: 0.2, ease: 'easeIn' });
    animate(".glow2", { top: '50%' }, { duration: 0.2, ease: 'easeIn' });
    await animate(".loader", { '--ytop': '100%', }, { duration: 0.2, ease: 'easeIn' });
    animate(".glow1", { left: '50%', x: '-50%' }, { duration: 0.2, ease: 'easeIn' });
    animate(".glow2", { left: '50%', right: 'auto', x: '-50%' }, { duration: 0.2, ease: 'easeIn' });
    await animate(".loader", { '--xleft': '50%', '--xright': '50%', }, { duration: 0.2, ease: 'easeIn' });
    animate(".glow1", { top: '0%', width: 0 }, { duration: 0.1, ease: 'easeIn' });
    animate(".glow2", { top: '0%', width: 0 }, { duration: 0.1, ease: 'easeIn' });
    animate(".loader", { '--size1': '0px', '--size2': '0px', '--ytop': '-10%' }, { duration: 0.1, ease: 'easeIn' });
    await animate(".triangle", { scaleY: 1, top: '200%' }, { duration: 0.2, ease: 'easeIn' });
    await animate(".triangle", { opacity: 0 }, { duration: 0.2, ease: 'easeIn' });
    animate(".triangle", { scaleY: 0, top: 0 }, { duration: 0.1, ease: 'easeIn' });
    setStart(false);
  };

  useEffect(() => {
    if (!start) return;
    startAnimating();
  }, [start]);

  return (
    <main className="grid place-items-center h-full p-4">
      <div ref={scope} className="relative bg-neutral-950 border border-neutral-800 rounded-2xl max-w-3xl h-40 w-full -mt-[10%] grid grid-rows-1 shadow-xs shadow-cyan-700/40">
        <textarea
          id="prompt"
          name="prompt"
          autoComplete="off"
          placeholder="Ask me anything your mind can comprehend ..."
          className="bg-transparent border-none outline-none text-neutral-400 placeholder:text-neutral-500 focus:ring-0 focus:border-none focus:outline-none resize-none p-4"
        />
        <button
          onClick={() => setStart(true)}
          className="justify-self-end shadow-[0px_1px_1px_rgb(255,255,255,0.5),inset_0px_0px_25px_rgb(61,209,255,0.1),0px_5px_10px_rgb(61,209,255,0.2)] px-5 py-2.5 bg-neutral-900 rounded-xl m-4 cursor-pointer hover:scale-105 transition-all duration-200 ease-in-out">
          Generate
        </button>
        <div
          className="loader absolute -z-[1] -inset-[2px] transition-all duration-200 ease-in-out rounded-2xl bg-no-repeat bg-size-[100%_100%]"
        />
        <div
          style={initialGlow}
          className="glow1 absolute h-1/2 -z-[1] shadow-[0px_-5px_30px_rgb(0,160,170,0.2),0px_0px_10px_rgb(0,161,170,0.1)] rounded-2xl"
        />
        <div
          style={initialGlow}
          className="glow2 absolute h-1/2 -z-[1] shadow-[0px_-5px_30px_rgb(0,160,170,0.2),0px_0px_10px_rgb(0,161,170,0.1)] rounded-2xl"
        />
        <div
          style={{
            backgroundImage: 'conic-gradient(from -68deg at 50% 100%, #007597 136deg, transparent 0turn)',
            transform: 'scaleY(0)'
          }}
          className="triangle absolute inset-x-0 h-full  blur-3xl opacity-50 origin-top -z-[1]"
        />
      </div>
    </main>
  );
}

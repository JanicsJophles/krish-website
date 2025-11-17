import { AnimatedAsciiArt } from '@/components/AnimatedAsciiArt';
import { PhoneModel } from '@/components/PhoneModel';
import { SocialHeader } from '@/components/SocialHeader';

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col" style={{ overflow: 'visible' }}>
      {/* Social Header - Fixed Position */}
      <SocialHeader />
      
      {/* 1. MAIN CONTENT GRID */}
      <div className="grid flex-1 grid-cols-1 md:grid-cols-5 min-h-screen" style={{ overflow: 'visible' }}>
        
        {/* LEFT (Text) - Spans 2 columns */}
        <div className="flex flex-col justify-center sm:justify-end p-6 sm:p-8 md:p-12 md:col-span-2 pt-24 sm:pt-28 md:pt-0" style={{ overflow: 'hidden' }}>
          <h1 className="font-serif text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl !leading-tight">
            Where <em className="italic">code</em> meets creativity,
            transforming vision into digital reality.
          </h1>
        </div>

        {/* RIGHT (Visuals) - Spans 3 columns - Hidden on mobile */}
        <div className="hidden md:relative md:flex items-center justify-center md:col-span-3 min-h-full" style={{ overflow: 'visible' }}>
          {/* ASCII Art (Background) - Much larger, taking up most of the screen */}
          <div className="absolute top-0 bottom-0 left-0 right-0 z-0 flex items-center justify-center" style={{ paddingTop: '6rem', paddingLeft: '4rem', paddingRight: '4rem' }}>
            <div style={{ transform: 'scale(1.5)', transformOrigin: 'center' }}>
              <AnimatedAsciiArt />
            </div>
          </div>
          
          {/* 3D Model (Foreground) */}
          <div className="relative z-10 h-full w-full flex items-center justify-center" style={{ paddingTop: '6rem' }}>
            <PhoneModel />
          </div>
        </div>
      </div>
    </main>
  );
}

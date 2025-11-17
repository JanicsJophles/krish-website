import { AnimatedAsciiArt } from '@/components/AnimatedAsciiArt';
import { SocialHeader } from '@/components/SocialHeader';

export default function Home() {
  return (
    <main className="flex h-screen flex-col overflow-visible">
      <SocialHeader />
      
      <div className="grid flex-1 grid-cols-1 md:grid-cols-5 h-full overflow-visible">
        
        <div className="flex flex-col justify-center sm:justify-end p-6 sm:p-8 md:p-12 md:col-span-2 pt-24 sm:pt-28 md:pt-0 overflow-hidden">
          <h1 className="font-serif text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl !leading-tight">
            Where <em className="italic">code</em> meets creativity,
            transforming vision into digital reality.
          </h1>
        </div>

        <div className="hidden md:relative md:flex items-center justify-center md:col-span-3 h-full overflow-visible">
          <div className="absolute top-0 bottom-0 left-0 right-0 z-0 flex items-center justify-center overflow-visible" style={{ paddingTop: '6rem', paddingLeft: '4rem', paddingRight: '4rem' }}>
            <div className="overflow-visible" style={{ transform: 'scale(1.5)', transformOrigin: 'center' }}>
              <AnimatedAsciiArt />
            </div>
          </div>
          
        </div>
      </div>
    </main>
  );
}

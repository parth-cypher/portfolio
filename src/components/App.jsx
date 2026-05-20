import Marquee from './components/Marquee';
import EditorialButton from './components/EditorialButton';
import SectionReveal from './components/SectionReveal';
import { motion } from 'framer-motion';

function App() {
  return (
    <div className="bg-stone-50 text-stone-900 min-h-screen font-sans selection:bg-stone-900 selection:text-stone-50">
      {/* Navigation / Branding */}
      <nav className="fixed top-0 w-full z-50 p-8 flex justify-between items-center mix-blend-difference">
        <motion.div 
          initial={{ opacity: 0, y: -10 }} 
          animate={{ 
            opacity: 1, 
            y: [0, -4, 0], // Continuous floating motion
          }}
          transition={{
            opacity: { duration: 1.5 },
            y: { 
              duration: 4, 
              repeat: Infinity, 
              ease: "easeInOut" 
            }
          }}
          className="text-2xl font-serif text-stone-50"
        >
          PP
        </motion.div>
        <EditorialButton className="!bg-stone-900 !text-stone-50 !border-none text-xs">
          Menu
        </EditorialButton>
      </nav>

      {/* Hero Section */}
      <header className="relative h-screen flex flex-col justify-center items-center overflow-hidden">
        <div className="absolute inset-0 flex flex-col justify-center">
          <Marquee text="Parth P Patil" speed={30} />
          <Marquee text="Parth P Patil" speed={25} reverse={true} />
        </div>
        
        <SectionReveal>
          <div className="relative z-10 text-center px-4">
            <motion.div
              animate={{
                y: [0, -12, 0], // Slow drifting "breathing" effect
              }}
              transition={{
                duration: 8,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              <h1 className="text-6xl md:text-9xl font-serif mb-6">
                Software <br /> <span className="italic">Artisan</span>
              </h1>
              <p className="max-w-md mx-auto text-stone-500 uppercase text-xs">
                Building digital experiences with cinematic precision
              </p>
            </motion.div>
          </div>
        </SectionReveal>
      </header>

      {/* About Section */}
      <section className="py-32 px-8 max-w-6xl mx-auto">
        <SectionReveal>
          <div className="grid md:grid-cols-2 gap-20 items-center">
            <div className="aspect-[4/5] bg-stone-200 grayscale hover:grayscale-0 transition-all duration-700 overflow-hidden">
              <motion.div 
                whileHover={{ scale: 1.05 }}
                className="w-full h-full bg-[url('https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1000')] bg-cover bg-center"
              />
            </div>
            <div>
              <h2 className="text-4xl font-serif mb-8">Creative Direction & Development</h2>
              <p className="text-stone-600 leading-relaxed mb-10 text-lg">
                Based in the intersection of aesthetics and functionality. I specialize in 
                React ecosystems, focusing on high-performance motion design and 
                editorial layouts.
              </p>
              <EditorialButton>Read Story</EditorialButton>
            </div>
          </div>
        </SectionReveal>
      </section>

      {/* Projects Grid */}
      <section className="py-32 bg-stone-100">
        <div className="max-w-7xl mx-auto px-8">
          <SectionReveal>
            <div className="flex justify-between items-end mb-20">
              <h2 className="text-5xl font-serif">Selected Works</h2>
              <span className="text-stone-400 font-mono text-sm">(01—04)</span>
            </div>
          </SectionReveal>
          
          <div className="grid md:grid-cols-2 gap-12">
            {[1, 2, 3, 4].map((i) => (
              <SectionReveal key={i} delay={i * 0.1}>
                <div className="group cursor-pointer">
                  <div className="aspect-video bg-stone-200 mb-6 overflow-hidden relative">
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-500" />
                  </div>
                  <h3 className="text-2xl font-serif">Project Title {i}</h3>
                  <p className="text-stone-400 uppercase text-xs tracking-widest mt-2">Design / Development</p>
                </div>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
export default App;

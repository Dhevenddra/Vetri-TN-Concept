import { motion } from 'framer-motion';
import PhoneFrame from '../components/PhoneFrame';
import PrimaryButton from '../components/PrimaryButton';

/**
 * Screen 1 — Welcome
 *
 * This is the example screen, fully built. Use it as the template for the
 * other 11 screens. The visual language locked here (peach-cream wash,
 * editorial portrait position, restrained typography, single red CTA)
 * must propagate across the system.
 */
export default function Welcome() {
  return (
    <PhoneFrame>
      <div className="relative h-full w-full bg-hero-gradient-soft overflow-hidden">
        {/* Subtle TN-shape watermark (replace with SVG of TN outline at 8% opacity) */}
        <div
          aria-hidden
          className="absolute inset-x-0 top-12 h-[420px] opacity-[0.07] pointer-events-none"
          style={{
            backgroundImage: 'url(/assets/tn-outline.svg)',
            backgroundRepeat: 'no-repeat',
            backgroundPosition: 'center',
            backgroundSize: 'contain',
          }}
        />

        {/* Editorial portrait — generated separately via vijay-image-prompt.md */}
        <div className="relative h-[480px] w-full">
          <img
            src="/assets/vijay-portrait.png"
            alt=""
            className="absolute inset-0 w-full h-full object-cover object-top"
            style={{
              maskImage:
                'linear-gradient(180deg, rgba(0,0,0,1) 0%, rgba(0,0,0,1) 75%, rgba(0,0,0,0) 100%)',
              WebkitMaskImage:
                'linear-gradient(180deg, rgba(0,0,0,1) 0%, rgba(0,0,0,1) 75%, rgba(0,0,0,0) 100%)',
            }}
          />
        </div>

        {/* Content block */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
          className="px-6 pt-2 pb-8 flex flex-col gap-5"
        >
          <div>
            <h1 className="text-h1 font-display text-ink text-center">
              Together, Let's Build the<br />Future of Tamil Nadu
            </h1>
            <p className="mt-2 text-caption text-tvk-red text-center font-tamil tracking-wide">
              வெற்றி தமிழ்நாடு
            </p>
          </div>

          <p className="text-body text-ink-2 text-center px-2">
            Citizen services, real-time governance, accountability — built for
            every citizen of Tamil Nadu.
          </p>

          <PrimaryButton>Get Started →</PrimaryButton>

          <p className="text-caption text-ink-3 text-center">
            A design concept inspired by a citizen-first vision · @Dhevenddra
          </p>
        </motion.div>
      </div>
    </PhoneFrame>
  );
}

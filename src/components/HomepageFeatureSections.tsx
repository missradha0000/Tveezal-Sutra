import { ArrowRight, Check } from 'lucide-react';
import { Link } from 'react-router-dom';
import everyDeviceImg from '../assets/images/feature_every_device_1797232182069.jpg';
import instantWorkflowImg from '../assets/images/feature_instant_workflow_1797232181511.jpg';
import localPrivacyImg from '../assets/images/feature_local_privacy_1797232180542.jpg';
import { DownloadableImageFigure } from './DownloadableImageFigure';

const LOCAL_PRIVACY_IMG = localPrivacyImg;
const INSTANT_WORKFLOW_IMG = instantWorkflowImg;
const EVERY_DEVICE_IMG = everyDeviceImg;

/**
 * Clean, generously spaced Smallpdf-style alternating editorial sections:
 * Short crisp copy paired with distinct, clickable & downloadable visual assets.
 */
export function HomepageFeatureSections() {
  return (
    <section className="bg-white py-20 sm:py-28 dark:bg-[#0B1120]">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        {/* Centered Calm Opener */}
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-2xl font-extrabold tracking-tight text-slate-950 sm:text-4xl dark:text-white [text-wrap:balance]">
            Keep Your Simple Tasks Simple
          </h2>
          <p className="mt-3.5 text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-400">
            One calm workspace for 50 browser utilities—built to finish everyday tasks fast without installs, accounts, or waiting.
          </p>
        </div>

        <div className="mt-16 space-y-20 sm:mt-20 sm:space-y-28">
          {/* Story 1: Text Left, Downloadable Visual Right */}
          <article className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-6">
              <p className="text-xs font-bold text-[#43A047] dark:text-[#66BB6A]">
                Private by Architecture
              </p>
              <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl dark:text-white [text-wrap:balance]">
                100% Client-Side—Files Never Leave Your Device
              </h3>
              <p className="mt-3.5 text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-300">
                Unlike online converters that upload your documents to remote servers, Tveezal Sutra runs right inside your browser tab. Close the tab whenever you finish and nothing stays behind.
              </p>
              <div className="mt-6">
                <Link
                  to="/privacy-policy"
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-[#1E88E5] transition-opacity hover:opacity-80 dark:text-[#60A5FA]"
                >
                  <span>Read our privacy approach</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <DownloadableImageFigure
                src={LOCAL_PRIVACY_IMG}
                alt="Minimalist studio illustration of local in-browser privacy shield over a laptop workspace"
                title="Local In-Browser Privacy Architecture"
                filename="tveezal-sutra-local-privacy.jpg"
                accentHex="#43A047"
              />
            </div>
          </article>

          {/* Story 2: Downloadable Visual Left, Text Right */}
          <article className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="order-2 lg:order-1 lg:col-span-6">
              <DownloadableImageFigure
                src={INSTANT_WORKFLOW_IMG}
                alt="Minimalist layered composition representing PDF, image, text, finance, and utility browser tools"
                title="Five Color-Coded Smart Tool Suites"
                filename="tveezal-sutra-color-suites.jpg"
                accentHex="#E53935"
              />
            </div>

            <div className="order-1 lg:order-2 lg:col-span-6">
              <p className="text-xs font-bold text-[#1E88E5] dark:text-[#60A5FA]">
                50 Tools · 5 Categories
              </p>
              <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl dark:text-white [text-wrap:balance]">
                Every Everyday Tool Organized by Color
              </h3>
              <p className="mt-3.5 text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-300">
                From merging PDFs and removing photo backgrounds to calculating EMIs, counting words, or generating QR codes—every suite has its own distinct color so you recognize your workspace in one glance.
              </p>
              <div className="mt-6">
                <Link
                  to="/all-tools"
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-[#1E88E5] transition-opacity hover:opacity-80 dark:text-[#60A5FA]"
                >
                  <span>Browse all 50 tools by category</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </article>

          {/* Story 3: Text Left, Downloadable Visual Right */}
          <article className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-6">
              <p className="text-xs font-bold text-[#8E24AA] dark:text-[#CE93D8]">
                Global &amp; Accessible
              </p>
              <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl dark:text-white [text-wrap:balance]">
                Free Forever, Ready in 30 Global Languages
              </h3>
              <p className="mt-3.5 text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-300">
                There are no trials, paywalls, or sign-up walls. Switch effortlessly between Light and Dark mode, or pick from 30 global languages inside the menu drawer on any phone or desktop.
              </p>
              <ul className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm font-medium text-slate-700 dark:text-slate-300">
                <li className="inline-flex items-center gap-1.5">
                  <Check className="h-4 w-4 text-[#43A047]" />
                  <span>Zero Login</span>
                </li>
                <li className="inline-flex items-center gap-1.5">
                  <Check className="h-4 w-4 text-[#1E88E5]" />
                  <span>Light &amp; Dark Mode</span>
                </li>
                <li className="inline-flex items-center gap-1.5">
                  <Check className="h-4 w-4 text-[#8E24AA]" />
                  <span>30 Languages + RTL</span>
                </li>
              </ul>
            </div>

            <div className="lg:col-span-6">
              <DownloadableImageFigure
                src={EVERY_DEVICE_IMG}
                alt="Minimalist desk showing laptop, tablet, and smartphone running Tveezal Sutra color-coded tools"
                title="Seamless Across Desktop, Tablet & Mobile"
                filename="tveezal-sutra-every-device.jpg"
                accentHex="#8E24AA"
              />
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

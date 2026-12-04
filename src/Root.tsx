import React from 'react';
import {Composition} from 'remotion';
import {ProblemToSolution} from './compositions/ProblemToSolution';
import {ProductWalkthrough} from './compositions/ProductWalkthrough';
import {SolutionOverview} from './solutions/SolutionOverview';
import {HowItWorks} from './solutions/HowItWorks';
import {SoftwareDemo} from './solutions/SoftwareDemo';

/**
 * Independently renderable explainers share this workspace.
 *
 *   ProblemToSolution   55s — pitch & pain point → solution
 *   ProductWalkthrough  55s — screen-by-screen product demo
 *   SolutionOverview    36s — slide 7, cow → gateway → cloud → phone CTA
 *   HowItWorks          37s — slides 8–9, field-to-phone story
 */
export const RemotionRoot: React.FC = () => (
  <>
    <Composition
      id="ProblemToSolution"
      component={ProblemToSolution}
      durationInFrames={3300}
      fps={60}
      width={1920}
      height={1080}
    />
    <Composition
      id="ProductWalkthrough"
      component={ProductWalkthrough}
      durationInFrames={3300}
      fps={60}
      width={1920}
      height={1080}
    />

    <Composition
      id="SolutionOverview"
      component={SolutionOverview}
      durationInFrames={2160}
      fps={60}
      width={1920}
      height={1080}
    />
    <Composition
      id="HowItWorks"
      component={HowItWorks}
      durationInFrames={2220}
      fps={60}
      width={1920}
      height={1080}
    />

    <Composition
      id="SoftwareDemo"
      component={SoftwareDemo}
      durationInFrames={3600}
      fps={60}
      width={1920}
      height={1080}
    />
  </>
);

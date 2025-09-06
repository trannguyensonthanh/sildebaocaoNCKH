// src/App.js

import React from 'react';
import { Deck, Slide, FlexBox, Box, FullScreen } from 'spectacle';
import styled from 'styled-components';

// Import the theme
import theme from './theme';

// Import the dynamic background
import Particles from 'react-tsparticles';
import { loadFull } from 'tsparticles';
import particlesOptions from './particles.json';

// Import all slide components
import TitleSlide from './slides/01_TitleSlide';
import AgendaSlide from './slides/02_AgendaSlide';
import ProblemSlide from './slides/03_ProblemSlide';
import CoreChallengeSlide from './slides/04_CoreChallengeSlide';
import BottleneckSlide from './slides/05_BottleneckSlide';
import SolutionSlide from './slides/06_SolutionSlide';
import TechnologySlide from './slides/07_TechnologySlide';
import ArchitectureSlide from './slides/08_ArchitectureSlide';
import DetectionTrackingSlide from './slides/09_DetectionTrackingSlide';
import ReIDSlide from './slides/10_ReIDSlide';
import OpenVinoSlide from './slides/11_OpenVinoSlide';
import ExperimentSlide from './slides/12_ExperimentSlide';
import ResultSlide from './slides/13_ResultSlide';
import DemoSlide from './slides/14_DemoSlide';
import ConclusionSlide from './slides/15_ConclusionSlide';
import FutureWorkSlide from './slides/16_FutureWorkSlide';
import QASlide from './slides/17_QASlide';
// ... import các slide khác sẽ ở đây

const StyledDeck = styled(Deck)`
  background: none; // Make deck transparent to see particles behind
`;

function App() {
  const particlesInit = async (main) => {
    await loadFull(main);
  };

  return (
    <>
      <Particles
        id="tsparticles"
        init={particlesInit}
        options={particlesOptions}
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          zIndex: -1,
        }}
      />
      <StyledDeck theme={theme} transition="fade">
        {/* Các slide sẽ được đặt ở đây */}
        <TitleSlide />
        <AgendaSlide />
        <ProblemSlide />
        <CoreChallengeSlide />
        <BottleneckSlide />
        <SolutionSlide />
        <TechnologySlide />
        <ArchitectureSlide />
        <DetectionTrackingSlide />
        <ReIDSlide />
        <OpenVinoSlide />
        <ExperimentSlide />
        <ResultSlide />
        <DemoSlide />
        <ConclusionSlide />
        <FutureWorkSlide />
        <QASlide />
        {/* Placeholder for other slides */}

        {/* Slide ví dụ để bạn thấy nó hoạt động */}
      </StyledDeck>
    </>
  );
}

export default App;

// src/slides/12_ExperimentSlide.js

import React from 'react';
import { Slide, Heading, FlexBox, Box, Text, Appear } from 'spectacle';
import styled from 'styled-components';

// [CHÈN HÌNH ẢNH]: Bạn cần logo của PyTorch và OpenVINO.
// Lưu chúng vào 'src/assets/images/pytorch-logo.svg' và 'src/assets/images/openvino-logo.svg'
import pytorchLogo from '../assets/images/pytorch-logo.png';
import openvinoLogo from '../assets/images/openvino-logo.svg';

const ScenarioBox = styled(FlexBox)`
  flex-direction: column;
  align-items: center;
  justify-content: center;
  border: 2.5px solid #00fff7;
  border-radius: 18px;
  padding: 40px 20px;
  width: 45%;
  height: 350px;
  background: linear-gradient(135deg, #23272f 80%, #00fff71a 100%);
  box-shadow: 0 4px 32px #00fff7a0, 0 1.5px 0 #00fff7;
  transition: box-shadow 0.3s;
  &:hover {
    box-shadow: 0 8px 48px #00fff7cc, 0 2px 0 #00fff7;
  }
`;

const VsText = styled(Text)`
  font-size: 80px;
  font-weight: bold;
  color: #a0aec0;
  margin: 0 40px;
`;

const ExperimentSlide = () => (
  <Slide
    backgroundColor="#181c24"
    style={{
      background:
        'radial-gradient(ellipse at 60% 0%, #23272f 60%, #181c24 100%)',
      minHeight: '100vh',
      position: 'relative',
      overflow: 'hidden',
    }}
  >
    <FlexBox
      height="100vh"
      flexDirection="column"
      justifyContent="center"
      alignItems="center"
    >
      <Heading
        margin="0 0 60px 0"
        fontSize="38px"
        color="#00FFF7"
        style={{
          fontWeight: 800,
          letterSpacing: 1.2,
          textShadow: '0 2px 18px #00fff7a0, 0 1px 0 #000',
          textAlign: 'center',
        }}
      >
        Performance Benchmark
      </Heading>

      <FlexBox alignItems="center" justifyContent="center" width="100%">
        <ScenarioBox>
          <img
            src={pytorchLogo}
            alt="PyTorch Logo"
            width={100}
            height={100}
            style={{
              marginBottom: 8,
              filter: 'drop-shadow(0 0 12px #ff6a00a0)',
            }}
          />
          <Heading
            fontSize="h2"
            color="#FF6A00"
            margin="20px 0"
            style={{ textShadow: '0 1px 8px #ff6a00a0' }}
          >
            Baseline
          </Heading>
          <Text
            fontSize="20px"
            color="#E0F7FA"
            style={{ textShadow: '0 1px 8px #00fff7a0' }}
          >
            Native PyTorch Inference
          </Text>
        </ScenarioBox>

        <Appear>
          <VsText style={{ textShadow: '0 2px 18px #00fff7a0' }}>VS</VsText>
        </Appear>

        <ScenarioBox>
          <img
            src={openvinoLogo}
            alt="OpenVINO Logo"
            width={100}
            height={100}
            style={{
              marginBottom: 8,
              filter: 'drop-shadow(0 0 12px #00fff7a0)',
            }}
          />
          <Heading
            fontSize="h2"
            color="#00FFF7"
            margin="20px 0"
            style={{ textShadow: '0 1px 8px #00fff7a0' }}
          >
            Optimized
          </Heading>
          <Text
            fontSize="20px"
            color="#FFD700"
            style={{ textShadow: '0 1px 8px #FFD700a0' }}
          >
            OpenVINO™ Inference
          </Text>
        </ScenarioBox>
      </FlexBox>

      <Appear>
        <Text
          fontSize="30px"
          color="#00FFF7"
          textAlign="center"
          margin="60px 0 0 0"
          style={{ textShadow: '0 1px 8px #00fff7a0' }}
        >
          <strong>Environment:</strong> Identical Intel® CPU Hardware.{' '}
          <strong>Goal:</strong> Measure FPS & Latency.
        </Text>
      </Appear>
    </FlexBox>
    <SlideNumber />
  </Slide>
);

const SlideNumber = () => (
  <div
    style={{
      position: 'absolute',
      bottom: 18,
      left: 0,
      width: '100%',
      textAlign: 'center',
      fontSize: 18,
      color: '#00fff7a0',
      letterSpacing: 2,
      fontFamily: 'Inter, sans-serif',
      userSelect: 'none',
      zIndex: 10,
    }}
  >
    12
  </div>
);

export default ExperimentSlide;

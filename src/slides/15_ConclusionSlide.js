// src/slides/15_ConclusionSlide.js

import React from 'react';
import { Slide, Heading, FlexBox, Box, Text, Appear } from 'spectacle';
import styled from 'styled-components';

const ConclusionPoint = styled(FlexBox)`
  align-items: center;
  margin: 25px 0;
  font-size: 36px;
`;

const CheckIcon = styled.span`
  font-size: 40px;
  margin-right: 25px;
  color: #38b2ac; // A green-ish teal
`;

const ConclusionSlide = () => (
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
        margin="0 0 5px 0"
        fontSize="38px"
        color="#00FFF7"
        style={{
          fontWeight: 800,
          letterSpacing: 1.2,
          textShadow: '0 2px 18px #00fff7a0, 0 1px 0 #000',
          textAlign: 'center',
        }}
      >
        Conclusion
      </Heading>

      <Box width="90%">
        <Appear>
          <ConclusionPoint
            style={{
              background: 'rgba(0,255,247,0.07)',
              borderRadius: 14,
              boxShadow: '0 2px 12px #00fff7a0',
              padding: '18px 0',
            }}
          >
            <CheckIcon
              style={{ color: '#00FFF7', textShadow: '0 1px 8px #00fff7a0' }}
            >
              ✅
            </CheckIcon>
            <Text
              fontSize="22px"
              color="#E0F7FA"
              textAlign="left"
              margin="0"
              style={{ textShadow: '0 1px 8px #00fff7a0' }}
            >
              Successfully engineered a complete, end-to-end{' '}
              <strong style={{ color: '#FFD700' }}>MC-MOT system</strong>.<br />
              The system integrates multiple modules, from data acquisition and
              preprocessing to detection, tracking, and visualization, ensuring
              a seamless workflow for real-world applications.
            </Text>
          </ConclusionPoint>
        </Appear>

        <Appear>
          <ConclusionPoint
            style={{
              background: 'rgba(0,255,247,0.07)',
              borderRadius: 14,
              boxShadow: '0 2px 12px #00fff7a0',
              padding: '18px 0',
            }}
          >
            <CheckIcon
              style={{ color: '#00FFF7', textShadow: '0 1px 8px #00fff7a0' }}
            >
              ✅
            </CheckIcon>
            <Text
              fontSize="22px"
              color="#E0F7FA"
              textAlign="left"
              margin="0"
              style={{ textShadow: '0 1px 8px #FFD700a0' }}
            >
              Demonstrated a transformative{' '}
              <strong style={{ color: '#FFD700' }}>
                ~8858% performance breakthrough
              </strong>{' '}
              on CPUs using Intel® OpenVINO™.
              <br />
              This significant acceleration enables real-time processing even on
              resource-constrained hardware, making advanced AI accessible to a
              broader range of users and industries.
            </Text>
          </ConclusionPoint>
        </Appear>

        <Appear>
          <ConclusionPoint
            style={{
              background: 'rgba(0,255,247,0.07)',
              borderRadius: 14,
              boxShadow: '0 2px 12px #00fff7a0',
              padding: '18px 0',
            }}
          >
            <CheckIcon
              style={{ color: '#00FFF7', textShadow: '0 1px 8px #00fff7a0' }}
            >
              ✅
            </CheckIcon>
            <Text
              fontSize="22px"
              color="#E0F7FA"
              textAlign="left"
              margin="0"
              style={{ textShadow: '0 1px 8px #FFD700a0' }}
            >
              Unlocked the potential for deploying complex AI surveillance
              systems{' '}
              <strong style={{ color: '#FFD700' }}>
                cost-effectively, without reliance on GPUs
              </strong>
              .<br />
              This opens up new opportunities for smart city solutions, public
              safety, and enterprise security, especially in environments where
              GPU resources are limited or unavailable.
            </Text>
          </ConclusionPoint>
        </Appear>

        <Appear>
          <ConclusionPoint
            style={{
              background: 'rgba(0,255,247,0.07)',
              borderRadius: 14,
              boxShadow: '0 2px 12px #00fff7a0',
              padding: '18px 0',
            }}
          >
            <CheckIcon
              style={{ color: '#00FFF7', textShadow: '0 1px 8px #00fff7a0' }}
            >
              ✅
            </CheckIcon>
            <Text
              fontSize="22px"
              color="#E0F7FA"
              textAlign="left"
              margin="0"
              style={{ textShadow: '0 1px 8px #FFD700a0' }}
            >
              The project lays a solid foundation for future research and
              development.
              <br />
              Potential directions include integrating more advanced AI models,
              expanding to edge devices, and enhancing system robustness for
              diverse real-world scenarios.
            </Text>
          </ConclusionPoint>
        </Appear>
      </Box>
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
    15
  </div>
);

export default ConclusionSlide;

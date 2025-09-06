// src/slides/16_FutureWorkSlide.js

import React from 'react';
import { Slide, Heading, FlexBox, Box, Text, Appear } from 'spectacle';
import styled from 'styled-components';

const FutureBox = styled(Box)`
  background: linear-gradient(90deg, #23272f 80%, #00fff71a 100%);
  border-left: 5px solid #00fff7;
  border-radius: 14px;
  box-shadow: 0 2px 12px #00fff7a0;
  padding: 24px 36px;
  margin: 24px 0;
  width: 82%;
  text-align: left;
  transition: box-shadow 0.3s;
  &:hover {
    box-shadow: 0 8px 32px #00fff7cc;
  }
`;

const FutureWorkSlide = () => (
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
        margin="0 0 48px 0"
        fontSize="38px"
        color="#00FFF7"
        style={{
          fontWeight: 800,
          letterSpacing: 1.2,
          textShadow: '0 2px 18px #00fff7a0, 0 1px 0 #000',
          textAlign: 'center',
        }}
      >
        Future Work
      </Heading>

      <Box
        width="100%"
        display="flex"
        flexDirection="column"
        alignItems="center"
      >
        <Appear>
          <FutureBox>
            <Heading
              fontSize="h3"
              color="#00FFF7"
              margin="0 0 10px 0"
              style={{ textShadow: '0 1px 8px #00fff7a0' }}
            >
              Functional Expansion
            </Heading>
            <Text
              fontSize="20px"
              color="#E0F7FA"
              margin="0"
              style={{ textShadow: '0 1px 8px #00fff7a0' }}
            >
              Integrate vehicle attribute recognition (color, type) and speed
              estimation.
            </Text>
          </FutureBox>
        </Appear>
        <Appear>
          <FutureBox>
            <Heading
              fontSize="h3"
              color="#00FFF7"
              margin="0 0 10px 0"
              style={{ textShadow: '0 1px 8px #00fff7a0' }}
            >
              Edge Computing
            </Heading>
            <Text
              fontSize="20px"
              color="#E0F7FA"
              margin="0"
              style={{ textShadow: '0 1px 8px #00fff7a0' }}
            >
              Deploy the system on low-power edge devices using Intel® Movidius™
              VPUs.
            </Text>
          </FutureBox>
        </Appear>
        <Appear>
          <FutureBox>
            <Heading
              fontSize="h3"
              color="#00FFF7"
              margin="0 0 10px 0"
              style={{ textShadow: '0 1px 8px #00fff7a0' }}
            >
              System Integration
            </Heading>
            <Text
              fontSize="20px"
              color="#E0F7FA"
              margin="0"
              style={{ textShadow: '0 1px 8px #00fff7a0' }}
            >
              Develop a complete Graphical User Interface (GUI) for real-time
              monitoring and data querying.
            </Text>
          </FutureBox>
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
    16
  </div>
);

export default FutureWorkSlide;

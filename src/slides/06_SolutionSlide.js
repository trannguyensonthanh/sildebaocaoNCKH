// src/slides/06_SolutionSlide.js

import React from 'react';
import { Slide, Heading, Text, FlexBox, Box, Appear, Image } from 'spectacle';
import styled from 'styled-components';

// [CHÈN HÌNH ẢNH]: Bạn cần tạo một sơ đồ khối tổng quan đơn giản.
// Sơ đồ nên có các khối: "Camera Input" -> "AI Pipeline (Tdetectors)" -> "Vehicle Insights".
// Lưu nó vào 'src/assets/images/system-overview-diagram.svg'
import systemOverview from '../assets/images/system-overview-diagram.svg';

const SolutionBox = styled(Box)`
  border: 2px solid #00fff7;
  border-radius: 18px;
  padding: 28px 44px;
  background: linear-gradient(135deg, #23272f 60%, #1a202c 100%);
  box-shadow: 0 4px 24px #00fff733, 0 2px 18px rgba(0, 0, 0, 0.25);
  transition: transform 0.3s, box-shadow 0.3s;
  &:hover {
    transform: translateY(-8px) scale(1.03);
    box-shadow: 0 8px 32px #00fff7cc, 0 2px 24px rgba(0, 0, 0, 0.32);
  }
`;

const SolutionSlide = () => (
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
        margin="0 0 20px 0"
        fontSize="46px"
        color="#00FFF7"
        style={{
          fontWeight: 800,
          letterSpacing: 1.2,
          textShadow: '0 1px 12px #00fff7a0, 0 1px 0 #000',
          textAlign: 'center',
        }}
      >
        Our Solution: The Tdetectors System
      </Heading>

      <Image
        src={systemOverview}
        width="72%"
        style={{
          marginBottom: 20,
          borderRadius: 12,
          boxShadow: '0 1px 10px #00fff7a0',
        }}
      />

      <FlexBox width="100%" justifyContent="center" gap="32px" mt="20px">
        <Appear>
          <SolutionBox>
            <Text
              fontSize="34px"
              color="#F6E05E"
              margin="0"
              style={{ fontWeight: 700, textShadow: '0 1px 6px #00fff7a0' }}
            >
              A Comprehensive AI Pipeline
            </Text>
            <Text
              fontSize="25px"
              color="#CBD5E0"
              margin="8px 0 0 0"
              style={{ fontWeight: 500 }}
            >
              Detect{' '}
              <span style={{ color: '#00FFF7', fontWeight: 700 }}>→</span> Track{' '}
              <span style={{ color: '#00FFF7', fontWeight: 700 }}>→</span>{' '}
              Recognize{' '}
              <span style={{ color: '#00FFF7', fontWeight: 700 }}>→</span> Re-ID
            </Text>
          </SolutionBox>
        </Appear>
        <Appear>
          <SolutionBox>
            <Text
              fontSize="34px"
              color="#F6E05E"
              margin="0"
              style={{ fontWeight: 700, textShadow: '0 1px 6px #00fff7a0' }}
            >
              The Secret Weapon 🚀
            </Text>
            <Text
              fontSize="25px"
              color="#CBD5E0"
              margin="8px 0 0 0"
              style={{ fontWeight: 500 }}
            >
              Optimized by{' '}
              <strong
                style={{ color: '#00FFF7', textShadow: '0 1px 6px #00fff7a0' }}
              >
                Intel® OpenVINO™
              </strong>{' '}
              for CPU
            </Text>
          </SolutionBox>
        </Appear>
      </FlexBox>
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
    6
  </div>
);

export default SolutionSlide;

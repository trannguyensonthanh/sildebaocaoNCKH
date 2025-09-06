// src/slides/10_ReIDSlide.js

import React from 'react';
import { Slide, Heading, Text, FlexBox, Box, Image } from 'spectacle';

// [CHÈN HÌNH ẢNH]: Sử dụng sơ đồ kiến trúc Multi-Branch từ báo cáo.
// Lưu vào 'src/assets/images/re-id-architecture.png'
import reidArchitecture from '../assets/images/re-id-architecture.png';

const ReIDSlide = () => (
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
        margin="0 0 32px 0"
        fontSize="38px"
        color="#00FFF7"
        style={{
          fontWeight: 800,
          letterSpacing: 1.2,
          textShadow: '0 2px 18px #00fff7a0, 0 1px 0 #000',
          textAlign: 'center',
        }}
      >
        Deep Dive: The "Visual Fingerprint"
      </Heading>
      <FlexBox width="100%" justifyContent="center" alignItems="center">
        <Box width="60%">
          <Image
            src={reidArchitecture}
            width="100%"
            style={{ borderRadius: 12, boxShadow: '0 4px 32px #00fff7a0' }}
          />
        </Box>
        <Box width="40%" paddingLeft="30px">
          <Text
            fontSize="20px"
            color="#E0F7FA"
            textAlign="left"
            lineHeight="1.7"
            style={{ textShadow: '0 1px 8px #00fff7a0' }}
          >
            We employ a{' '}
            <strong style={{ color: '#00FFF7' }}>
              Multi-Branch Architecture
            </strong>{' '}
            to learn diverse features.
          </Text>
          <br />
          <Text
            fontSize="18px"
            color="#00FFF7"
            textAlign="left"
            lineHeight="1.6"
            style={{ textShadow: '0 1px 8px #00fff7a0' }}
          >
            - <strong>Global Branch (ResNet)</strong> captures the overall
            appearance.
          </Text>
          <Text
            fontSize="18px"
            color="#00FFF7"
            textAlign="left"
            lineHeight="1.6"
            style={{ textShadow: '0 1px 8px #00fff7a0' }}
          >
            - <strong>Attention Branch (BotNet)</strong> focuses on unique,
            local details.
          </Text>
          <br />
          <Text
            fontSize="18px"
            color="#FFD700"
            textAlign="left"
            lineHeight="1.6"
            style={{ textShadow: '0 1px 8px #FFD700a0' }}
          >
            This creates a robust and unique "fingerprint" vector for each
            vehicle, enabling accurate re-identification.
          </Text>
        </Box>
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
    10
  </div>
);

export default ReIDSlide;

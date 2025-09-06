// src/slides/04_CoreChallengeSlide.js

import React from 'react';
import { Slide, Heading, Text, Image, FlexBox, Box } from 'spectacle';

// [CHÈN HÌNH ẢNH]: Sử dụng hình ảnh trực quan hóa bài toán Re-ID
// (có bản đồ và 4 camera) và lưu vào 'src/assets/images/mc-mot-challenge.png'
import reidChallengeImage from '../assets/images/mc-mot-challenge.png';
import trackingVehicleImage from '../assets/images/tracking-vehicle.png';

const CoreChallengeSlide = () => (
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
        fontSize="48px"
        color="#00FFF7"
        margin="0 0 22px 0"
        style={{
          fontWeight: 800,
          letterSpacing: 1.5,
          textShadow: '0 2px 24px #00fff7a0, 0 1px 0 #000',
          textAlign: 'center',
        }}
      >
        The Core Challenge: Re-Identification
      </Heading>
      <Text
        fontSize="28px"
        color="#CBD5E0"
        margin="0 0 28px 0"
        textAlign="center"
        maxWidth="900px"
        style={{ textShadow: '0 1px 8px #00fff7a0', fontWeight: 500 }}
      >
        How can we be certain that the vehicle seen by Camera A is the{' '}
        <strong style={{ color: '#F6E05E' }}>SAME ONE</strong> seen by Camera C?
      </Text>
      <Box
        width="100%"
        display="flex"
        flexDirection="row"
        justifyContent="center"
        alignItems="center"
        gap="0"
        style={{ position: 'relative', marginBottom: 18 }}
      >
        <Box
          width="50%"
          display="flex"
          justifyContent="flex-end"
          alignItems="center"
          padding="0 10px 0 0"
        >
          <Image
            src={reidChallengeImage}
            style={{
              width: '100%',
              height: 'auto',
              maxHeight: '320px',
              objectFit: 'contain',
              borderRadius: '16px',
              boxShadow: '0 4px 18px #00fff7a0',
              border: '2px solid #718096',
              background: '#1a202c',
            }}
            alt="ReID Challenge"
          />
        </Box>
        <Box
          width="50%"
          display="flex"
          justifyContent="flex-start"
          alignItems="center"
          padding="0 0 0 10px"
        >
          <Image
            src={trackingVehicleImage}
            style={{
              width: '100%',
              height: 'auto',
              maxHeight: '320px',
              objectFit: 'contain',
              borderRadius: '16px',
              boxShadow: '0 4px 18px #38B2AC88',
              border: '2px solid #38B2AC',
              background: '#1a202c',
            }}
            alt="Tracking Vehicle"
          />
        </Box>
        {/* Subtle accent under images */}
        <div
          style={{
            position: 'absolute',
            left: '25%',
            bottom: '-18px',
            width: '50%',
            height: '18px',
            background:
              'radial-gradient(ellipse at center, #00fff7 0%, #23272f 60%, transparent 100%)',
            opacity: 0.18,
            filter: 'blur(2px)',
            zIndex: 0,
          }}
        />
      </Box>
    </FlexBox>
    <SlideNumber />
  </Slide>
);
// Add slide number at the bottom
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
    4
  </div>
);
export default CoreChallengeSlide;

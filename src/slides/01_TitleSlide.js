// src/slides/01_TitleSlide.js

import React from 'react';
import { Slide, Heading, FlexBox, Box, Text, Image } from 'spectacle';

// [CHÈN HÌNH ẢNH]: Bạn cần tải logo của PTIT
// và lưu vào thư mục 'src/assets/images/ptit-logo.png'
import ptitLogo from '../assets/images/ptit-logo.png';

const TitleSlide = () => (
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
    <div
      style={{
        position: 'absolute',
        top: '-120px',
        left: '-120px',
        width: 400,
        height: 400,
        background:
          'radial-gradient(circle, #00fff7 0%, #23272f 60%, transparent 100%)',
        opacity: 0.18,
        filter: 'blur(8px)',
        zIndex: 0,
        animation: 'pulse 3s infinite alternate',
      }}
    />
    <FlexBox
      height="100vh"
      flexDirection="column"
      justifyContent="center"
      alignItems="center"
      style={{ zIndex: 1, padding: '0 32px' }}
    >
      <Box textAlign="center" margin="0 0 18px 0">
        <FlexBox alignItems="center" justifyContent="center" gap="18px">
          <Image
            src={ptitLogo}
            width="110px"
            style={{ filter: 'drop-shadow(0 0 12px #00fff7a0)' }}
          />
          <Box textAlign="left">
            <Heading
              color="#00FFF7"
              fontSize="35px"
              margin="0"
              style={{
                fontWeight: 700,
                letterSpacing: 1.1,
                textShadow: '0 2px 12px #00fff7a0, 0 1px 0 #000',
                lineHeight: 1.2,
              }}
            >
              Posts and Telecommunications Institute of Technology
              <br />
              <span style={{ fontSize: 32, color: '#00FFF7', fontWeight: 600 }}>
                HCM Branch
              </span>
            </Heading>
          </Box>
        </FlexBox>
      </Box>

      <Box textAlign="center">
        <Heading
          color="#fff"
          fontSize="45px"
          margin="0 0 18px 0"
          style={{
            fontWeight: 900,
            letterSpacing: 1.2,
            textShadow: '0 2px 18px #00fff7a0, 0 1px 0 #000, 0 0 6px #F6E05E80',
          }}
        >
          <span style={{ color: '#00FFF7', fontSize: 38 }}>🚦</span> Tdetectors:
          <br />
          <span style={{ color: '#F6E05E', fontSize: 50 }}>
            Vehicle Surveillance &amp; Re-Identification
          </span>
          <br />
          <span style={{ fontWeight: 700, color: '#00FFF7', fontSize: 50 }}>
            with Intel® OpenVINO™
          </span>
        </Heading>

        <Text
          color="#CBD5E0"
          fontSize="25px"
          textAlign="center"
          margin="18px 0 0 0"
          style={{ textShadow: '0 1px 8px #00fff7a0', fontWeight: 500 }}
        >
          <b>Student Researchers:</b> Nguyen Duy Thai, Tran Nguyen Son Thanh,
          Cao Duy Thai
        </Text>
        <Text
          color="#CBD5E0"
          fontSize="20px"
          textAlign="center"
          margin="6px 0 0 0"
          style={{ textShadow: '0 1px 8px #F6E05E80', fontWeight: 500 }}
        >
          <b>Supervisor:</b> Dr. Huynh Trung Tru
        </Text>
      </Box>
    </FlexBox>
    <style>{`
      @keyframes pulse {
        0% { opacity: 0.18; transform: scale(1); }
        100% { opacity: 0.32; transform: scale(1.08); }
      }
    `}</style>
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
    1
  </div>
);

export default TitleSlide;

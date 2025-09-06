// src/slides/03_ProblemSlide.js

import React from 'react';
import { Slide, Heading, Text, FlexBox, Box, Appear, Image } from 'spectacle';
import styled from 'styled-components';

// [CHÈN HÌNH ẢNH]: Bạn cần một bức ảnh chất lượng cao, góc rộng
// về cảnh kẹt xe đặc trưng của TP.HCM. Lưu vào 'src/assets/images/traffic-hcmc.png'
import trafficImage from '../assets/images/traffic-hcmc.png';

const ImageContainer = styled(Box)`
  position: relative;
  width: 92%;
  height: 440px;
  overflow: hidden;
  border-radius: 18px;
  box-shadow: 0 10px 32px 0 #00fff733, 0 2px 24px rgba(0, 0, 0, 0.45);
  border: 2px solid #00fff7;
  margin-bottom: 10px;
`;

const StyledImage = styled(Image)`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
`;

const Overlay = styled(Box)`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: linear-gradient(
    to top,
    rgba(24, 28, 36, 0.98) 2%,
    rgba(0, 255, 247, 0.1) 60%,
    rgba(24, 28, 36, 0.1) 100%
  );
`;

const Caption = styled(Text)`
  position: absolute;
  bottom: 22px;
  left: 32px;
  color: #00fff7;
  font-style: italic;
  font-size: 20px;
  text-shadow: 0 2px 12px #23272f, 0 1px 0 #000;
`;

const ProblemSlide = () => (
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
        margin="0 0 36px 0"
        fontSize="54px"
        color="#00FFF7"
        style={{
          fontWeight: 800,
          letterSpacing: 1.5,
          textShadow: '0 2px 24px #00fff7a0, 0 1px 0 #000',
          textAlign: 'center',
        }}
      >
        The Urban Traffic Challenge
      </Heading>

      <ImageContainer>
        <StyledImage src={trafficImage} />
        <Overlay />
        <Caption>
          Ho Chi Minh City's high-density, mixed traffic environment.
        </Caption>
      </ImageContainer>

      <Appear>
        <Text
          fontSize="28px"
          color="#F6E05E"
          textAlign="center"
          margin="30px 0 0 0"
          style={{
            textShadow: '0 2px 12px #00fff7a0',
            fontWeight: 600,
            maxWidth: 900,
          }}
        >
          Existing surveillance systems are disconnected, labor-intensive, and
          fail to provide a cohesive, city-wide view.
        </Text>
      </Appear>
    </FlexBox>

    {/* Slide number */}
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
      3
    </div>
  </Slide>
);

export default ProblemSlide;

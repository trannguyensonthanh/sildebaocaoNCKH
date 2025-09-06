// src/slides/09_DetectionTrackingSlide.js

import React from 'react';
import { Slide, Heading, Text, FlexBox, Box, Image } from 'spectacle';
import styled from 'styled-components';

// [CHÈN HÌNH ẢNH]: Sử dụng hình ảnh demo tracking trong giao thông đông đúc.
// Lưu vào 'src/assets/images/dense-traffic-tracking.png'
import trackingImage from '../assets/images/dense-traffic-tracking.png';

const ImageBox = styled(Box)`
  border: 3px solid #00ffff;
  border-radius: 10px;
  overflow: hidden;
  box-shadow: 0 10px 30px rgba(0, 255, 255, 0.2);
`;

const DetectionTrackingSlide = () => (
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
        Deep Dive: Detection & Tracking
      </Heading>
      <FlexBox width="100%" justifyContent="center" alignItems="center">
        <Box width="40%" paddingRight="30px">
          <Text
            fontSize="20px"
            color="#E0F7FA"
            textAlign="left"
            lineHeight="1.7"
            style={{ textShadow: '0 1px 8px #00fff7a0' }}
          >
            Our fine-tuned <strong style={{ color: '#00FFF7' }}>YOLOv12</strong>{' '}
            model achieves high precision in detecting vehicles even in complex,
            high-density scenes.
          </Text>
          <br />
          <Text
            fontSize="20px"
            color="#E0F7FA"
            textAlign="left"
            lineHeight="1.7"
            style={{ textShadow: '0 1px 8px #00fff7a0' }}
          >
            <strong style={{ color: '#00FFF7' }}>BoT-SORT</strong> maintains
            stable, consistent tracking IDs, effectively handling short-term
            occlusions and preventing ID switches.
          </Text>
        </Box>
        <Box width="60%">
          <ImageBox style={{ boxShadow: '0 4px 32px #00fff7a0' }}>
            <Image
              src={trackingImage}
              width="80%"
              style={{ borderRadius: 12 }}
            />
          </ImageBox>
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
    9
  </div>
);

export default DetectionTrackingSlide;

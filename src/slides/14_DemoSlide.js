// src/slides/14_DemoSlide.js

import React from 'react';
import { Slide, Heading, FlexBox, Box, Image, Text } from 'spectacle';

// [CHÈN HÌNH ẢNH]: Sử dụng lại hình ảnh Re-ID xe tải qua 4 camera.
// Lưu vào 'src/assets/images/mc-mot-challenge.png'
import reidResultImage from '../assets/images/mc-mot-challenge.png';

const DemoSlide = () => (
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
        margin="0 0 24px 0"
        fontSize="38px"
        color="#00FFF7"
        style={{
          fontWeight: 800,
          letterSpacing: 1.1,
          textShadow: '0 1px 10px #00fff7a0, 0 1px 0 #000',
          textAlign: 'center',
        }}
      >
        System in Action: Journey Reconstruction
      </Heading>
      <Box
        width="90%"
        display="flex"
        justifyContent="center"
        margin="0 0 24px 0"
      >
        <Image
          src={reidResultImage}
          width="100%"
          style={{
            maxWidth: '900px',
            maxHeight: '55vh',
            borderRadius: 10,
            boxShadow: '0 2px 16px #00fff7a0',
            objectFit: 'contain',
          }}
        />
      </Box>
      <Text
        fontSize="22px"
        color="#E0F7FA"
        textAlign="center"
        margin="0 0 0 0"
        style={{ textShadow: '0 1px 8px #00fff7a0' }}
      >
        The fully optimized pipeline successfully re-identifies vehicles across
        the network, turning isolated detections into a cohesive journey.
      </Text>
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
    14
  </div>
);

export default DemoSlide;

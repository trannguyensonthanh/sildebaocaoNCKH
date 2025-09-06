// src/slides/13_ResultSlide.js

import React from 'react';
import { Slide, Heading, FlexBox, Box, Text, Appear, Image } from 'spectacle';

// [CHÈN HÌNH ẢNH]: Sử dụng 2 biểu đồ so sánh FPS và Latency từ báo cáo.
// Lưu vào 'src/assets/images/fps-latency-charts.png'
import resultCharts from '../assets/images/fps-latency-charts.png';

const StatBox = ({ title, value, percent, color }) => (
  <Box
    textAlign="center"
    style={{
      background: 'rgba(0,255,247,0.07)',
      border: `2.5px solid ${color}`,
      borderRadius: 16,
      boxShadow: `0 4px 32px ${color}80`,
      padding: '28px 36px',
      minWidth: 220,
      margin: '0 18px',
    }}
  >
    <Text
      fontSize="h3"
      color={color}
      margin="0"
      style={{ textShadow: `0 1px 8px ${color}80` }}
    >
      {title}
    </Text>
    <Text
      fontSize="h1"
      color="#E0F7FA"
      margin="10px 0"
      style={{ textShadow: `0 2px 18px ${color}80` }}
    >
      {value}
    </Text>
    <Text
      fontSize="h2"
      color={color}
      style={{ textShadow: `0 1px 8px ${color}80` }}
    >
      {percent}
    </Text>
  </Box>
);

const ResultSlide = () => (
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
      flexDirection="row"
      justifyContent="center"
      alignItems="center"
      width="100%"
    >
      {/* Left: Title and Stat Boxes */}
      <FlexBox
        flexDirection="column"
        alignItems="flex-start"
        width="36%"
        minWidth="260px"
        maxWidth="440px"
        style={{ paddingRight: 16 }}
      >
        <Heading
          margin="0 0 32px 0"
          fontSize="32px"
          color="#00FFF7"
          style={{
            fontWeight: 800,
            letterSpacing: 1.2,
            textShadow: '0 2px 18px #00fff7a0, 0 1px 0 #000',
            textAlign: 'left',
          }}
        >
          The Result: A ~90x Performance Leap
        </Heading>
        <Text
          fontSize="30px"
          color="#E0F7FA"
          margin="0 0 32px 0"
          style={{ textShadow: '0 1px 8px #00fff7a0' }}
        >
          So sánh hiệu năng giữa{' '}
          <strong style={{ color: '#FF6A00' }}>PyTorch</strong> và{' '}
          <strong style={{ color: '#00FFF7' }}>OpenVINO™</strong> trên cùng phần
          cứng Intel® CPU.
        </Text>
      </FlexBox>
      {/* Right: Chart Image */}
      <Box width="60%" minWidth="340px" display="flex" justifyContent="center">
        <Image
          src={resultCharts}
          width="100%"
          style={{
            maxHeight: '75vh',
            maxWidth: '1000px',
            borderRadius: 16,
            boxShadow: '0 6px 36px #00fff7a0',
            objectFit: 'contain',
          }}
        />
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
    13
  </div>
);

export default ResultSlide;

// src/slides/11_OpenVinoSlide.js

import React from 'react';
import { Slide, Heading, FlexBox, Box, Text, Image, Appear } from 'spectacle';

// [CHÈN HÌNH ẢNH]: Sử dụng sơ đồ quy trình OpenVINO từ báo cáo.
// Lưu vào 'src/assets/images/openvino-workflow.svg'
import openvinoWorkflow from '../assets/images/openvino-workflow.png';

const OpenVinoSlide = () => (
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
        fontSize="38px"
        color="#00FFF7"
        style={{
          fontWeight: 800,
          letterSpacing: 1.2,
          textShadow: '0 2px 18px #00fff7a0, 0 1px 0 #000',
          textAlign: 'center',
        }}
      >
        Breaking the Limit with OpenVINO™
      </Heading>
      <Image
        src={openvinoWorkflow}
        width="98%"
        maxWidth="1100px"
        style={{
          borderRadius: 16,
          boxShadow: '0 6px 36px #00fff7a0',
          margin: '18px 0 8px 0',
        }}
      />
      <FlexBox justifyContent="space-around" width="100%" mt="18px">
        <Appear>
          <Box
            width="100%"
            style={{
              background: 'rgba(0,255,247,0.07)',
              borderRadius: 10,
              boxShadow: '0 2px 12px #00fff7a0',
              padding: '10px',
              minWidth: 180,
              maxWidth: 340,
            }}
          >
            <Heading
              fontSize="32px"
              color="#00FFF7"
              style={{ textShadow: '0 1px 8px #00fff7a0', marginBottom: 6 }}
            >
              What it Does
            </Heading>
            <Text
              color="#E0F7FA"
              fontSize="16px"
              lineHeight="2"
              style={{ textShadow: '0 1px 8px #00fff7a0' }}
            >
              Converts trained PyTorch models into a hyper-optimized format.
            </Text>
          </Box>
        </Appear>
        <Appear>
          <Box
            width="100%"
            style={{
              background: 'rgba(0,255,247,0.07)',
              borderRadius: 10,
              boxShadow: '0 2px 12px #00fff7a0',
              padding: '10px',
              minWidth: 180,
              maxWidth: 340,
            }}
          >
            <Heading
              fontSize="32px"
              color="#00FFF7"
              style={{ textShadow: '0 1px 8px #00fff7a0', marginBottom: 6 }}
            >
              How it Works
            </Heading>
            <Text
              color="#E0F7FA"
              fontSize="16px"
              lineHeight="1.6"
              style={{ textShadow: '0 1px 8px #00fff7a0' }}
            >
              Utilizes Graph Fusion & CPU-specific vector instructions
              (AVX2/AVX512) to maximize hardware performance.
            </Text>
          </Box>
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
    11
  </div>
);

export default OpenVinoSlide;

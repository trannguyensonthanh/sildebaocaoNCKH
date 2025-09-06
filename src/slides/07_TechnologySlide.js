// src/slides/07_TechnologySlide.js

import React from 'react';
import { Slide, Heading, FlexBox, Box, Text } from 'spectacle';
import styled from 'styled-components';

// [CHÈN HÌNH ẢNH]: Tải các logo sau và lưu vào 'src/assets/images/':
// - yolov8-logo.svg (Logo của YOLOv8, có thể dùng thay cho v12)
// - transformer-logo.svg (Logo của Transformers)
// - botsort-logo.svg (Bạn có thể tự tạo một logo đơn giản cho BoT-SORT)
// - openvino-logo.svg (Logo của Intel OpenVINO)
import { ReactComponent as YoloLogo } from '../assets/images/yolov8-logo.svg';
import { ReactComponent as TransformerLogo } from '../assets/images/transformer-logo.svg';
import { ReactComponent as BotsortLogo } from '../assets/images/botsort-logo.svg';
import { ReactComponent as OpenVinoLogo } from '../assets/images/openvino-logo.svg';

const TechCard = styled(Box)`
  background: linear-gradient(135deg, #23272f 60%, #1a202c 100%);
  border-radius: 16px;
  padding: 18px 10px 18px 10px;
  margin: 0 18px;
  width: 180px;
  text-align: center;
  box-shadow: 0 4px 18px #00fff733, 0 2px 12px rgba(0, 0, 0, 0.18);
  border: 2px solid #00fff7;
  transition: transform 0.3s, box-shadow 0.3s;
  position: relative;
  z-index: 1;
  &:hover {
    transform: translateY(-8px) scale(1.04);
    box-shadow: 0 8px 24px #00fff7cc, 0 2px 18px rgba(0, 0, 0, 0.22);
  }
`;

const TechnologySlide = () => (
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
        margin="0 0 38px 0"
        fontSize="54px"
        color="#00FFF7"
        style={{
          fontWeight: 800,
          letterSpacing: 1.5,
          textShadow: '0 2px 24px #00fff7a0, 0 1px 0 #000',
          textAlign: 'center',
        }}
      >
        Core Technology Stack
      </Heading>
      <FlexBox justifyContent="center" alignItems="stretch" gap="18px">
        <TechCard>
          <YoloLogo height="80px" width="80px" />
          <Text
            color="#F6E05E"
            fontSize="22px"
            margin="12px 0 4px 0"
            style={{ fontWeight: 700, textShadow: '0 1px 8px #00fff7a0' }}
          >
            YOLOv12
          </Text>
          <Text
            color="#CBD5E0"
            fontSize="19px"
            margin="0"
            style={{ fontWeight: 500 }}
          >
            Detection
          </Text>
        </TechCard>
        <TechCard>
          <TransformerLogo height="80px" width="80px" />
          <Text
            color="#F6E05E"
            fontSize="22px"
            margin="12px 0 4px 0"
            style={{ fontWeight: 700, textShadow: '0 1px 8px #00fff7a0' }}
          >
            CCT
          </Text>
          <Text
            color="#CBD5E0"
            fontSize="19px"
            margin="0"
            style={{ fontWeight: 500 }}
          >
            Recognition
          </Text>
        </TechCard>
        <TechCard>
          <BotsortLogo height="80px" width="80px" />
          <Text
            color="#F6E05E"
            fontSize="22px"
            margin="12px 0 4px 0"
            style={{ fontWeight: 700, textShadow: '0 1px 8px #00fff7a0' }}
          >
            BoT-SORT
          </Text>
          <Text
            color="#CBD5E0"
            fontSize="19px"
            margin="0"
            style={{ fontWeight: 500 }}
          >
            Tracking
          </Text>
        </TechCard>
        <TechCard>
          <OpenVinoLogo height="80px" width="80px" />
          <Text
            color="#F6E05E"
            fontSize="22px"
            margin="12px 0 4px 0"
            style={{ fontWeight: 700, textShadow: '0 1px 8px #00fff7a0' }}
          >
            OpenVINO™
          </Text>
          <Text
            color="#CBD5E0"
            fontSize="19px"
            margin="0"
            style={{ fontWeight: 500 }}
          >
            Optimization
          </Text>
        </TechCard>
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
    7
  </div>
);

export default TechnologySlide;

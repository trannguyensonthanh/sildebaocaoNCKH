// src/slides/05_BottleneckSlide.js

import React from 'react';
import { Slide, Heading, FlexBox, Box, Text, Appear } from 'spectacle';
import styled from 'styled-components';

// [CHÈN HÌNH ẢNH]: Bạn sẽ cần 2 icon dạng SVG.
// Tải một icon 'GPU' và một icon 'CPU' và lưu chúng vào
// 'src/assets/images/gpu-icon.svg' và 'src/assets/images/cpu-icon.png'
import gpuIcon from '../assets/images/gpu-icon.png';
import cpuIcon from '../assets/images/cpu-icon.png';

const Badge = styled.div`
  display: inline-flex;
  align-items: center;
  font-size: 18px;
  font-weight: 600;
  padding: 7px 18px 7px 14px;
  border-radius: 20px;
  margin: 6px 0;
  box-shadow: 0 2px 8px #0002;
  background: ${({ type }) =>
    type === 'pro'
      ? 'linear-gradient(90deg, #1de9b6 60%, #00bcd4 100%)'
      : 'linear-gradient(90deg, #ffb300 60%, #e53e3e 100%)'};
  color: ${({ type }) => (type === 'pro' ? '#23272f' : '#fff')};
  letter-spacing: 0.5px;
  gap: 10px;
`;

const IconBox = styled(Box)`
  border: 2px solid ${(props) => props.borderColor};
  border-radius: 18px;
  padding: 32px 28px 28px 28px;
  width: 350px;
  min-height: 340px;
  text-align: center;
  background: linear-gradient(135deg, #23272f 60%, #1a202c 100%);
  box-shadow: 0 8px 32px 0 rgba(0, 0, 0, 0.35), 0 0 16px 2px #00fff7a0;
  transition: transform 0.3s cubic-bezier(0.4, 2, 0.6, 1), box-shadow 0.3s;
  position: relative;
  overflow: hidden;

  &:hover {
    transform: translateY(-12px) scale(1.03);
    box-shadow: 0 12px 36px 0 rgba(0, 0, 0, 0.45), 0 0 32px 4px #00fff7cc;
  }
`;

const BottleneckSlide = () => (
  <Slide
    backgroundColor="#181c24"
    style={{
      background:
        'radial-gradient(ellipse at 60% 0%, #23272f 60%, #181c24 100%)',
    }}
  >
    <FlexBox height="100%" flexDirection="column" justifyContent="flex-start">
      <Heading
        margin="0 0 60px 0"
        fontSize="64px"
        color="#00FFF7"
        textShadow="0 2px 24px #00fff7a0, 0 1px 0 #000"
        style={{ letterSpacing: 1.5, fontWeight: 800 }}
      >
        The Performance Bottleneck
      </Heading>
      <FlexBox justifyContent="space-around" width="100%" gap="40px">
        <Appear>
          <IconBox borderColor="#718096">
            <img
              src={gpuIcon}
              alt="GPU Icon"
              width={80}
              height={80}
              style={{ marginBottom: 10 }}
            />
            <Heading
              fontSize="h3"
              color="#00FFF7"
              margin="20px 0 10px 0"
              style={{ fontWeight: 700, letterSpacing: 1 }}
            >
              GPU
            </Heading>
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                marginTop: 18,
              }}
            >
              <Badge type="pro">
                <span role="img" aria-label="pro" style={{ fontSize: 22 }}>
                  ✔️
                </span>
                High Performance
              </Badge>
              <Badge type="con">
                <span role="img" aria-label="con" style={{ fontSize: 22 }}>
                  ⚡
                </span>
                High Cost & Power
              </Badge>
            </div>
          </IconBox>
        </Appear>

        <Appear>
          <IconBox borderColor="#718096">
            <img
              src={cpuIcon}
              alt="CPU Icon"
              width={80}
              height={80}
              style={{ marginBottom: 10 }}
            />
            <Heading
              fontSize="h3"
              color="#38B2AC"
              margin="20px 0 10px 0"
              style={{ fontWeight: 700, letterSpacing: 1 }}
            >
              CPU
            </Heading>
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                marginTop: 18,
              }}
            >
              <Badge type="pro">
                <span role="img" aria-label="pro" style={{ fontSize: 22 }}>
                  ✔️
                </span>
                Low Cost & Ubiquitous
              </Badge>
              <Badge type="con">
                <span role="img" aria-label="con" style={{ fontSize: 22 }}>
                  🐢
                </span>
                Traditionally Too Slow
              </Badge>
            </div>
          </IconBox>
        </Appear>
      </FlexBox>
      <Appear>
        <Text
          fontSize="36px"
          color="#00FFF7"
          textAlign="center"
          margin="30px 0 0 0"
          style={{ textShadow: '0 2px 16px #00fff7a0', fontWeight: 700 }}
        >
          The key question: Can we achieve{' '}
          <strong
            style={{ color: '#F6E05E', textShadow: '0 1px 8px #F6E05E80' }}
          >
            real-time performance
          </strong>{' '}
          on standard CPUs?
        </Text>
      </Appear>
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
    5
  </div>
);

export default BottleneckSlide;

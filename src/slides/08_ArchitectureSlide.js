// src/slides/08_ArchitectureSlide.js

import React from 'react';
import { Slide, Heading, Image, FlexBox, Box, Text } from 'spectacle';
import styled from 'styled-components';

// [CHÈN HÌNH ẢNH]: Sử dụng sơ đồ khối chi tiết từ báo cáo của bạn.
// Lưu vào 'src/assets/images/system-architecture-detailed.svg'
import architectureDiagram from '../assets/images/system-architecture-detailed.svg';

const ContentBox = styled(FlexBox)`
  background: rgba(30, 40, 50, 0.7);
  border-radius: 12px;
  border: 1px solid #00fff7a0;
  box-shadow: 0 4px 20px rgba(0, 255, 247, 0.2);
  padding: 32px 24px;
  width: 100%;
  align-items: center; // Vertically center items in the row
`;

const ImageWrapper = styled(Box)`
  flex: 1.2; // Give image a bit more space
  display: flex;
  justify-content: center;
  align-items: center;
  padding-right: 20px;
`;

const DescriptionWrapper = styled(Box)`
  flex: 1; // Give text slightly less space
  color: #e0e0e0;
  font-size: 24px;
  line-height: 1.6;
  text-align: left;
`;

const StyledListItem = styled.li`
  margin-bottom: 18px;
  padding-left: 10px;
`;

const StyledSubList = styled.ul`
  padding-left: 25px;
  list-style-type: circle;
  margin-top: 10px;
`;

const ArchitectureSlide = () => (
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
        margin="0 0 15px 0"
        fontSize="39px"
        color="#00FFF7"
        style={{
          fontWeight: 800,
          letterSpacing: 1.1,
          textShadow: '0 2px 18px #00fff7a0, 0 1px 0 #000',
          textAlign: 'center',
        }}
      >
        System Architecture
      </Heading>
      <ContentBox>
        <ImageWrapper>
          <Image
            src={architectureDiagram}
            width="100%"
            style={{
              maxHeight: '560px',
              borderRadius: 10,
              boxShadow: '0 2px 12px #00fff7a0',
            }}
          />
        </ImageWrapper>
        <DescriptionWrapper>
          <ol
            style={{
              margin: 0,
              paddingLeft: '18px',
              listStyle: 'decimal',
              fontSize: '18px',
            }}
          >
            <StyledListItem>
              <strong>Data Ingestion:</strong> The system accepts raw video
              streams or images from the HCMC camera network.
            </StyledListItem>
            <StyledListItem>
              <strong>Vehicle Tracking:</strong> A YOLOv12 model detects all
              vehicles, and BoT-SORT immediately assigns a stable{' '}
              <strong style={{ color: '#A0AEC0' }}>Local ID</strong>.
            </StyledListItem>
            <StyledListItem>
              <strong>Parallel Feature Extraction:</strong>
              <StyledSubList>
                <li>
                  <strong>LPR:</strong> Recognizes the license plate text.
                </li>
                <li>
                  <strong>Re-ID:</strong> Generates a unique "visual
                  fingerprint".
                </li>
              </StyledSubList>
            </StyledListItem>
            <StyledListItem>
              <strong>Multi-Camera Association:</strong> Assigns a persistent{' '}
              <strong style={{ color: '#A0AEC0' }}>Global ID</strong> using LP
              and feature vectors.
            </StyledListItem>
            <StyledListItem>
              <strong>Optimized Execution:</strong> The entire AI pipeline is
              powered by the{' '}
              <strong style={{ color: '#00FFFF' }}>
                Intel® OpenVINO™ Engine
              </strong>{' '}
              for maximum CPU performance.
            </StyledListItem>
          </ol>
        </DescriptionWrapper>
      </ContentBox>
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
    8
  </div>
);

export default ArchitectureSlide;

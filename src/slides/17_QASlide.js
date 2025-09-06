import React from 'react';
import { Slide, Heading, FlexBox, Text } from 'spectacle';

const QASlide = () => (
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
        color="#00FFF7"
        fontSize="90px"
        margin="0 0 24px 0"
        style={{
          fontWeight: 900,
          letterSpacing: 2,
          textShadow: '0 4px 32px #00fff7a0, 0 1px 0 #000',
          textAlign: 'center',
        }}
      >
        Thank You
      </Heading>
      <Heading
        color="#FFD700"
        fontSize="48px"
        margin="0 0 60px 0"
        style={{
          fontWeight: 800,
          letterSpacing: 1.5,
          textShadow: '0 2px 18px #FFD700a0, 0 1px 0 #000',
          textAlign: 'center',
        }}
      >
        Q &amp; A
      </Heading>
      <Text
        color="#E0F7FA"
        fontSize="28px"
        style={{ textShadow: '0 1px 8px #00fff7a0' }}
      >
        Nguyen Duy Thai - N22DCCN077
      </Text>
      <Text
        color="#E0F7FA"
        fontSize="28px"
        style={{ textShadow: '0 1px 8px #00fff7a0' }}
      >
        Tran Nguyen Son Thanh - N22DCCN078
      </Text>
      <Text
        color="#E0F7FA"
        fontSize="28px"
        style={{ textShadow: '0 1px 8px #00fff7a0' }}
      >
        Cao Duy Thai - N22DCCN076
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
    17
  </div>
);

export default QASlide;

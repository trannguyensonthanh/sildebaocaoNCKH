// src/slides/02_AgendaSlide.js

import React from 'react';
import {
  Slide,
  Heading,
  UnorderedList,
  ListItem,
  Appear,
  FlexBox,
} from 'spectacle';

const AgendaSlide = () => (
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
    <Heading
      fontSize="54px"
      color="#00FFF7"
      margin="0 0 40px 0"
      style={{
        fontWeight: 800,
        letterSpacing: 1.5,
        textShadow: '0 2px 24px #00fff7a0, 0 1px 0 #000',
        textAlign: 'center',
      }}
    >
      Agenda
    </Heading>
    <FlexBox alignItems="flex-start" justifyContent="center">
      <UnorderedList
        fontSize="30px"
        style={{
          color: '#F6E05E',
          fontWeight: 600,
          width: 1000,
          background: 'rgba(30,40,60,0.7)',
          borderRadius: 18,
          boxShadow: '0 4px 32px #00fff733',
          padding: '36px 48px',
          border: '1.5px solid #00FFF7',
        }}
      >
        <Appear>
          <ListItem
            margin="18px 0"
            style={{ color: '#fff', textShadow: '0 1px 8px #00fff7a0' }}
          >
            <span style={{ color: '#00FFF7', fontWeight: 700 }}>1.</span> The
            Real-World Problem &amp; Core Challenges
          </ListItem>
        </Appear>
        <Appear>
          <ListItem
            margin="18px 0"
            style={{ color: '#fff', textShadow: '0 1px 8px #00fff7a0' }}
          >
            <span style={{ color: '#00FFF7', fontWeight: 700 }}>2.</span>{' '}
            Objectives &amp; Proposed Solution
          </ListItem>
        </Appear>
        <Appear>
          <ListItem
            margin="18px 0"
            style={{ color: '#fff', textShadow: '0 1px 8px #00fff7a0' }}
          >
            <span style={{ color: '#00FFF7', fontWeight: 700 }}>3.</span> System
            Architecture &amp; Core Technologies
          </ListItem>
        </Appear>
        <Appear>
          <ListItem
            margin="18px 0"
            style={{
              color: '#00FFF7',
              fontWeight: 700,
              textShadow: '0 1px 12px #00fff7cc',
            }}
          >
            4. Experimental Results &amp; Performance Breakthrough
          </ListItem>
        </Appear>
        <Appear>
          <ListItem
            margin="18px 0"
            style={{ color: '#fff', textShadow: '0 1px 8px #00fff7a0' }}
          >
            <span style={{ color: '#00FFF7', fontWeight: 700 }}>5.</span>{' '}
            Conclusion &amp; Future Work
          </ListItem>
        </Appear>
      </UnorderedList>
    </FlexBox>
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
    2
  </div>
);
export default AgendaSlide;

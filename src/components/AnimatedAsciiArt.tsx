'use client';

import { useState, useEffect, useRef } from 'react';

type PatternType = 'donut' | 'spiral' | 'sphere' | 'wave';

const width = 360;
const height = 135;
const chars = ' .,-~:;=!*#$@';

// --- All Generative Functions (Unchanged) ---
// (generateDonutArray, generateSpiralArray, generateSphereArray, generateWaveArray, arrayToString, interpolatePatterns)

function getPatternArray(
  p: PatternType,
  A: number,
  B: number,
  time: number
): number[][] {
  switch (p) {
    case 'donut': return generateDonutArray(A, B);
    case 'spiral': return generateSpiralArray(time);
    case 'sphere': return generateSphereArray(A, B);
    case 'wave': return generateWaveArray(time);
  }
}

// Generate pattern as a 2D array of character indices
function generateDonutArray(A: number, B: number): number[][] {
  const result: number[][] = Array(height).fill(null).map(() => Array(width).fill(0));
  const z: number[][] = Array(height).fill(null).map(() => Array(width).fill(0));
  
  const cA = Math.cos(A), sA = Math.sin(A),
        cB = Math.cos(B), sB = Math.sin(B);

  for (let j = 0; j < 6.28; j += 0.025) {
    const ct = Math.cos(j), st = Math.sin(j);
    for (let i = 0; i < 6.28; i += 0.008) {
      const sp = Math.sin(i), cp = Math.cos(i),
            h = ct + 2,
            D = 1 / (sp * h * sA + st * cA + 5),
            t = sp * h * cA - st * sA;

      const x = Math.floor((width / 2) + (width * 0.30) * D * (cp * h * cB - t * sB));
      const y = Math.floor((height / 2) + (height * 0.30) * D * (cp * h * sB + t * cB));
      
      if (y < height && y >= 0 && x >= 0 && x < width && D > z[y][x]) {
        z[y][x] = D;
        const N = Math.floor(8 * ((st * sA - sp * ct * cA) * cB - sp * ct * sA - st * cA - cp * ct * sB));
        result[y][x] = N > 0 ? N : 0;
      }
    }
  }

  return result;
}

// Spiral pattern (swirly thing)
function generateSpiralArray(time: number): number[][] {
  const result: number[][] = Array(height).fill(null).map(() => Array(width).fill(0));
  const centerX = width / 2;
  const centerY = height / 2;
  
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const dx = x - centerX;
      const dy = y - centerY;
      const dist = Math.sqrt(dx * dx + dy * dy);
      const angle = Math.atan2(dy, dx) + time;
      
      const spiral = (angle + dist * 0.05) % (Math.PI * 2);
      
      const intensity = Math.sin(spiral * 3) * 0.5 + 0.5;
      const charIndex = Math.floor(intensity * (chars.length - 1));
      
      if (dist < 65) {
        result[y][x] = charIndex;
      }
    }
  }
  
  return result;
}

// 3D rotating sphere (similar to donut)
function generateSphereArray(A: number, B: number): number[][] {
  const result: number[][] = Array(height).fill(null).map(() => Array(width).fill(0));
  const z: number[][] = Array(height).fill(null).map(() => Array(width).fill(0));
  
  const cA = Math.cos(A), sA = Math.sin(A),
        cB = Math.cos(B), sB = Math.sin(B);

  for (let j = 0; j < 6.28; j += 0.03) {
    const ct = Math.cos(j), st = Math.sin(j);
    for (let i = 0; i < 6.28; i += 0.01) {
      const sp = Math.sin(i), cp = Math.cos(i),
            h = ct + 1.5,
            D = 1 / (sp * h * sA + st * cA + 4),
            t = sp * h * cA - st * sA;

      const x = Math.floor((width / 2) + (width * 0.30) * D * (cp * h * cB - t * sB));
      const y = Math.floor((height / 2) + (height * 0.30) * D * (cp * h * sB + t * cB));
      
      if (y < height && y >= 0 && x >= 0 && x < width && D > z[y][x]) {
        z[y][x] = D;
        const N = Math.floor(8 * ((st * sA - sp * ct * cA) * cB - sp * ct * sA - st * cA - cp * ct * sB));
        result[y][x] = N > 0 ? N : 0;
      }
    }
  }

  return result;
}

// Wave pattern (similar to spiral - smooth flowing)
function generateWaveArray(time: number): number[][] {
  const result: number[][] = Array(height).fill(null).map(() => Array(width).fill(0));
  const centerX = width / 2;
  const centerY = height / 2;
  
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const dx = x - centerX;
      const dy = y - centerY;
      const dist = Math.sqrt(dx * dx + dy * dy);
      const angle = Math.atan2(dy, dx);
      
      // Create concentric waves with rotation
      const wave1 = Math.sin(dist * 0.15 - time * 2);
      const wave2 = Math.sin(angle * 3 + time * 1.5);
      const wave3 = Math.sin((dist * 0.1 + angle * 2) - time * 1.2);
      
      const combined = (wave1 + wave2 + wave3) / 3;
      const intensity = combined * 0.5 + 0.5;
      const charIndex = Math.floor(intensity * (chars.length - 1));
      
      if (dist < 65) {
        result[y][x] = charIndex;
      }
    }
  }
  
  return result;
}

// Convert array to string
function arrayToString(arr: number[][]): string {
  const lines: string[] = [];
  for (let y = 0; y < height; y++) {
    let line = '';
    for (let x = 0; x < width; x++) {
      line += chars[arr[y][x]] || ' ';
    }
    lines.push(line);
  }
  return lines.join('\n');
}

// Interpolate between two patterns
function interpolatePatterns(
  pattern1: number[][],
  pattern2: number[][],
  t: number
): number[][] {
  const result: number[][] = Array(height).fill(null).map(() => Array(width).fill(0));
  
  const smoothT = t * t * t * (t * (t * 6 - 15) + 10); // Smoothstep function
  
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const val1 = pattern1[y][x];
      const val2 = pattern2[y][x];
      
      const interpolated = val1 + (val2 - val1) * smoothT;
      result[y][x] = Math.max(0, Math.min(chars.length - 1, Math.round(interpolated)));
    }
  }
  
  return result;
}

export function AnimatedAsciiArt() {
  const [art, setArt] = useState('');
  const [pattern, setPattern] = useState<PatternType>('donut');
  
  // === THE FIX ===
  // We remove `nextPattern` state and use a ref instead.
  const nextPatternRef = useRef<PatternType>('spiral');
  // === END FIX ===

  const A = useRef(0);
  const B = useRef(0);
  const time = useRef(0);
  const patternTime = useRef(0);
  const isTransitioning = useRef(false);
  const transitionProgress = useRef(1);

  useEffect(() => {
    const interval = setInterval(() => {
      patternTime.current += 50;
      
      // Always update all animation variables
      A.current += 0.04;
      B.current += 0.02;
      time.current += 0.05;

      // Start transition
      if (patternTime.current >= 5000 && !isTransitioning.current) {
        isTransitioning.current = true;
        transitionProgress.current = 0;
        
        const patterns: PatternType[] = ['donut', 'spiral', 'sphere', 'wave'];
        const currentIndex = patterns.indexOf(pattern);
        const next = patterns[(currentIndex + 1) % patterns.length];
        
        // === THE FIX ===
        // Set the ref synchronously
        nextPatternRef.current = next;
        // === END FIX ===
      }
      
      let finalArray: number[][];
      let didTransitionEnd = false;

      // Check if transition is ending THIS frame
      if (isTransitioning.current && patternTime.current >= 8000) {
        didTransitionEnd = true;
        transitionProgress.current = 1;
      }

      // --- Render Logic ---
      if (isTransitioning.current) {
        const elapsed = patternTime.current - 5000;
        const transitionDuration = 3000;
        
        const t = (didTransitionEnd) ? 1 : Math.min(1, elapsed / transitionDuration);
        
        const currentArray = getPatternArray(pattern, A.current, B.current, time.current);
        
        // === THE FIX ===
        // Read from the ref synchronously
        const nextArray = getPatternArray(nextPatternRef.current, A.current, B.current, time.current);
        // === END FIX ===
        
        finalArray = interpolatePatterns(currentArray, nextArray, t);
      } else {
        // Normal animation
        finalArray = getPatternArray(pattern, A.current, B.current, time.current);
      }
      
      setArt(arrayToString(finalArray));

      // --- State Update (AFTER rendering) ---
      if (didTransitionEnd) {
        patternTime.current = 0;
        // === THE FIX ===
        // Set the new pattern from the ref
        setPattern(nextPatternRef.current);
        // === END FIX ===
        isTransitioning.current = false;
        transitionProgress.current = 0; // Reset for next cycle
      }

    }, 50);

    return () => clearInterval(interval);
  // === THE FIX ===
  // We only depend on `pattern` now.
  }, [pattern]);
  // === END FIX ===

  return (
    <pre 
      className="font-mono text-[4px] sm:text-[5px] md:text-[6px] lg:text-[7px] text-center text-gray-500 select-none whitespace-pre" 
      style={{ 
        lineHeight: '0.5'
      }}
    >
      {art}
    </pre>
  );
}
---
title: "Audio-Reactive Façade"
category: "02 — Living Worlds"
description: "A 40-meter building façade that pulses with live music, transforming architecture into a living instrument."
image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200&h=675&fit=crop"
techStack: ["vvvv", "DMX", "Art-Net", "LED"]
client: "International Music Festival"
year: 2024
stats:
  - value: "40m"
    label: "Façade Width"
  - value: "12k"
    label: "LED Pixels"
  - value: "3"
    label: "Nights"
challenge: "The festival needed a centerpiece installation that would unify the event visually and create a sense of place. The building façade was massive (40m wide), and the visuals needed to be visible from 200 meters away while remaining detailed up close."
solution: "We designed a custom LED matrix system with 12,000 individually addressable pixels. The visuals are generated in real-time using vvvv, with audio analysis driving the color, motion, and intensity. The system receives DMX/Art-Net signals and translates them to the LED controllers. Every beat, every frequency, every dynamic shift in the music is reflected in the architecture."
outcome: "The installation became the most photographed moment of the festival. Attendees reported feeling 'inside the music.' The client commissioned a permanent version for their headquarters."
order: 2
featured: true
---

## The Experience

As the sun sets, the building begins to breathe. Low frequencies pulse through the base, mid-ranges ripple across the middle, and high frequencies sparkle at the top. When the bass drops, the entire façade erupts in a wave of color that ripples from bottom to top.

## Technical Architecture

The system is built on a cluster of three high-performance computers running vvvv. Audio is captured via a dedicated sound card and analyzed in real-time using FFT (Fast Fourier Transform). The audio data drives a custom shader network that generates the visuals. The output is sent via Art-Net to 24 LED controllers, each managing 500 pixels.

## Hardware

- 12,000 RGBW LED pixels (custom spacing)
- 24 LED controllers (Art-Net)
- 3x High-performance computers (vvvv)
- Custom power distribution (120A total)
- Weatherproof enclosure (IP65)

## Code Highlights

The audio analysis runs at 60fps with <10ms latency. The system automatically adjusts brightness based on ambient light conditions to maintain visibility without causing light pollution.

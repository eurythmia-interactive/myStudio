---
title: "Interactive Brand Activation"
category: "01 — Playgrounds"
description: "A gesture-driven brand stand that turned passersby into participants, increasing dwell time by 340%."
image: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=1200&h=675&fit=crop"
techStack: ["TouchDesigner", "OpenCV", "Kinect", "WebSocket"]
client: "Global Sportswear Brand"
year: 2024
stats:
  - value: "340%"
    label: "Dwell Time Increase"
  - value: "2.4k"
    label: "Daily Interactions"
  - value: "98%"
    label: "Uptime"
challenge: "The brand needed a flagship store activation that would stop foot traffic and create shareable moments. Standard photo booths were no longer enough — they needed something that felt alive and responsive."
solution: "We built a custom computer vision system using OpenCV and Kinect that tracks visitor gestures in real-time. When someone raises their arms, the digital environment reacts — particles explode, colors shift, and the brand logo animates. The entire experience runs on a single laptop with TouchDesigner orchestrating the logic."
outcome: "The activation ran for 3 months in a high-traffic mall. Average dwell time increased from 8 seconds (industry standard) to 35 seconds. Social media mentions spiked 340%, and the client renewed the contract for two more locations."
order: 1
featured: true
---

## The Experience

Visitors approach the installation and see a large screen displaying a calm, abstract environment. As they move, the system detects their presence. When they raise their arms, the environment explodes with energy — particles, colors, and motion respond to their gestures in real-time.

## Technical Architecture

The system is built on a single high-performance laptop running TouchDesigner. A Kinect sensor captures depth data, which is processed by a custom OpenCV pipeline to detect body pose and gestures. The gesture data is sent via WebSocket to the TouchDesigner network, which drives the visual output and triggers audio cues.

## Hardware

- Kinect Azure (depth sensor)
- Custom laptop (RTX 3080, 32GB RAM)
- 65" 4K display
- Custom speaker system

## Code Highlights

The core gesture detection runs at 60fps with sub-50ms latency. The system is designed to handle multiple simultaneous users without performance degradation.

---
title: "Museum Exhibit Trigger"
category: "03 — Light, Motion & Matter"
description: "A custom sensor system that wakes up museum exhibits when visitors approach, running 24/7 for 18 months."
image: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=1200&h=675&fit=crop"
techStack: ["ESP32", "WLED", "Arduino", "MQTT"]
client: "National Science Museum"
year: 2023
stats:
  - value: "18mo"
    label: "Continuous Operation"
  - value: "2.4k"
    label: "Daily Triggers"
  - value: "99.7%"
    label: "Uptime"
challenge: "The museum had 12 interactive exhibits that were always 'on,' wasting energy and burning out components. They needed a system that would detect visitor presence and activate exhibits only when needed, without compromising the experience."
solution: "We designed a custom sensor network using ESP32 microcontrollers with Time-of-Flight sensors. Each exhibit has a sensor node that detects visitors within a 2-meter radius. When a visitor approaches, the node sends an MQTT message to a central broker, which triggers the exhibit's lighting, audio, and interactive elements. When the visitor leaves, the exhibit powers down after a 30-second delay."
outcome: "Energy consumption dropped 67%. Component lifespan increased by 3x. The system has run continuously for 18 months with 99.7% uptime. The museum is expanding the system to 40 more exhibits."
order: 3
featured: true
---

## The Experience

As you approach an exhibit, it wakes up. Lights fade in, audio begins, and interactive elements become active. When you leave, the exhibit gently powers down, saving energy and extending component life.

## Technical Architecture

The system is built on a mesh network of ESP32 microcontrollers. Each node runs custom firmware that reads Time-of-Flight sensor data and publishes presence events to an MQTT broker. A central server (Raspberry Pi) runs a Node.js application that listens to MQTT messages and triggers exhibit actions via serial commands.

## Hardware

- 12x ESP32 sensor nodes (custom PCB)
- 12x VL53L0X Time-of-Flight sensors
- 1x Raspberry Pi 4 (MQTT broker + control server)
- Custom power management (sleep/wake cycles)
- Weatherproof enclosures (IP54)

## Code Highlights

The ESP32 firmware is written in C++ using the Arduino framework. It uses deep sleep modes to conserve power, waking only to check for presence every 100ms. The system is designed to handle network interruptions gracefully, with local fallback logic.

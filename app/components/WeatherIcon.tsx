import React from "react";
import { View } from "react-native";
import Svg, { Circle, Path, Polygon } from "react-native-svg";

interface WeatherIconProps {
  condition: string;
  size?: number;
}

export function WeatherIcon({ condition, size = 60 }: WeatherIconProps) {
  const iconSize = size;

  const renderIcon = () => {
    switch (condition) {
      case "thunderstorm":
        return (
          <View
            style={{ width: iconSize, height: iconSize, position: "relative" }}
          >
            {/* Cloud */}
            <Svg
              width={iconSize}
              height={iconSize * 0.7}
              viewBox="0 0 100 70"
              style={{ position: "absolute", top: 0 }}
            >
              <Path
                d="M25,45 C15,45 10,35 20,30 C20,20 35,15 40,25 C50,20 65,25 60,35 C70,35 75,45 65,45 Z"
                fill="white"
                opacity={0.9}
              />
            </Svg>

            {/* Lightning bolts */}
            <Svg
              width={iconSize * 0.4}
              height={iconSize * 0.5}
              viewBox="0 0 20 25"
              style={{ position: "absolute", bottom: 0, left: iconSize * 0.2 }}
            >
              <Polygon
                points="8,0 3,12 7,12 2,25 12,10 8,10 13,0"
                fill="#FFD700"
              />
            </Svg>

            <Svg
              width={iconSize * 0.3}
              height={iconSize * 0.4}
              viewBox="0 0 15 20"
              style={{
                position: "absolute",
                bottom: iconSize * 0.05,
                right: iconSize * 0.25,
              }}
            >
              <Polygon
                points="6,0 2.5,9 5.5,9 1.5,20 9.5,8 6.5,8 10.5,0"
                fill="#FFD700"
              />
            </Svg>

            <Svg
              width={iconSize * 0.25}
              height={iconSize * 0.3}
              viewBox="0 0 12 15"
              style={{
                position: "absolute",
                bottom: iconSize * 0.1,
                left: iconSize * 0.6,
              }}
            >
              <Polygon points="5,0 2,7 4,7 1,15 8,6 5,6 9,0" fill="#FFD700" />
            </Svg>
          </View>
        );

      case "cloudy":
        return (
          <Svg width={iconSize} height={iconSize * 0.7} viewBox="0 0 100 70">
            <Path
              d="M25,45 C15,45 10,35 20,30 C20,20 35,15 40,25 C50,20 65,25 60,35 C70,35 75,45 65,45 Z"
              fill="white"
              opacity={0.9}
            />
          </Svg>
        );

      case "partly-cloudy-day":
        return (
          <View
            style={{ width: iconSize, height: iconSize, position: "relative" }}
          >
            {/* Sun */}
            <Svg
              width={iconSize * 0.6}
              height={iconSize * 0.6}
              viewBox="0 0 60 60"
              style={{ position: "absolute", top: 0, right: 0 }}
            >
              <Circle cx="30" cy="30" r="15" fill="#FFD700" />
              {/* Sun rays */}
              {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, index) => (
                <Path
                  key={index}
                  d={`M30,10 L30,5 M30,55 L30,50 M50,30 L55,30 M5,30 L10,30`}
                  stroke="#FFD700"
                  strokeWidth="2"
                  transform={`rotate(${angle} 30 30)`}
                />
              ))}
            </Svg>

            {/* Cloud */}
            <Svg
              width={iconSize * 0.7}
              height={iconSize * 0.5}
              viewBox="0 0 70 50"
              style={{ position: "absolute", bottom: 0, left: 0 }}
            >
              <Path
                d="M18,32 C11,32 7,25 14,21 C14,14 25,11 28,18 C35,14 46,18 43,25 C50,25 53,32 46,32 Z"
                fill="white"
                opacity={0.8}
              />
            </Svg>
          </View>
        );

      case "clear-day":
        return (
          <Svg width={iconSize} height={iconSize} viewBox="0 0 100 100">
            <Circle cx="50" cy="50" r="25" fill="#FFD700" />
            {/* Sun rays */}
            {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, index) => (
              <Path
                key={index}
                d="M50,15 L50,5 M50,95 L50,85 M85,50 L95,50 M5,50 L15,50"
                stroke="#FFD700"
                strokeWidth="3"
                transform={`rotate(${angle} 50 50)`}
              />
            ))}
          </Svg>
        );

      case "clear-night":
        return (
          <Svg width={iconSize} height={iconSize} viewBox="0 0 100 100">
            <Path
              d="M40,20 C40,45 60,65 85,65 C80,80 65,90 45,85 C20,80 10,55 15,35 C20,25 30,20 40,20 Z"
              fill="white"
              opacity={0.9}
            />
          </Svg>
        );

      case "rain":
        return (
          <View
            style={{ width: iconSize, height: iconSize, position: "relative" }}
          >
            {/* Cloud */}
            <Svg
              width={iconSize}
              height={iconSize * 0.6}
              viewBox="0 0 100 60"
              style={{ position: "absolute", top: 0 }}
            >
              <Path
                d="M25,40 C15,40 10,30 20,25 C20,15 35,10 40,20 C50,15 65,20 60,30 C70,30 75,40 65,40 Z"
                fill="white"
                opacity={0.9}
              />
            </Svg>

            {/* Rain drops */}
            {[0.2, 0.4, 0.6, 0.8].map((position, index) => (
              <Svg
                key={index}
                width={iconSize * 0.1}
                height={iconSize * 0.3}
                viewBox="0 0 4 12"
                style={{
                  position: "absolute",
                  bottom: 0,
                  left: iconSize * position,
                }}
              >
                <Path
                  d="M2,0 L2,10 M2,10 C2.5,10.5 2.5,11.5 2,12 C1.5,11.5 1.5,10.5 2,10"
                  stroke="#87CEEB"
                  strokeWidth="0.5"
                  fill="none"
                />
              </Svg>
            ))}
          </View>
        );

      default:
        return (
          <Svg width={iconSize} height={iconSize} viewBox="0 0 100 100">
            <Circle cx="50" cy="50" r="25" fill="#FFD700" />
          </Svg>
        );
    }
  };

  return (
    <View
      style={{
        width: iconSize,
        height: iconSize,
        justifyContent: "center",
        alignItems: "center",
        shadowColor: "rgba(0, 0, 0, 0.2)",
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 1,
        shadowRadius: 16,
      }}
    >
      {renderIcon()}
    </View>
  );
}

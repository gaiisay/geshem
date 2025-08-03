import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { Image, Text, View } from "react-native";
import MapView, { Marker, Polygon } from "react-native-maps";
import { useLocation } from "../hooks/useLocation";
import { useRadar } from "../hooks/useRadar";

interface RadarMapProps {
  height?: number;
}

export function RadarMap({ height = 300 }: RadarMapProps) {
  const { location } = useLocation();
  const [currentFrameIndex, setCurrentFrameIndex] = useState(0);
  const animationIntervalRef = useRef<ReturnType<typeof setInterval> | null>(
    null
  );

  const { frames, geometry, isLoading, error } = useRadar({
    lat: location?.coords.latitude,
    lon: location?.coords.longitude,
    enabled: !!location,
  });

  const startRadarAnimation = useCallback(() => {
    if (animationIntervalRef.current) {
      clearInterval(animationIntervalRef.current);
    }

    if (frames.length > 1) {
      animationIntervalRef.current = setInterval(() => {
        setCurrentFrameIndex((prevIndex) => {
          const nextIndex = (prevIndex + 1) % frames.length;
          return nextIndex;
        });
      }, 1000); // 1 second per frame
    }
  }, [frames.length]);

  // Start animation when frames are available
  useEffect(() => {
    if (frames.length > 1) {
      startRadarAnimation();
    } else if (frames.length === 1) {
      setCurrentFrameIndex(0);
    }
    return () => {
      if (animationIntervalRef.current) {
        clearInterval(animationIntervalRef.current);
      }
    };
  }, [frames, startRadarAnimation]);

  // Get current radar frame
  const currentFrame = useMemo(() => {
    if (frames.length > 0 && currentFrameIndex < frames.length) {
      return frames[currentFrameIndex];
    }
    return null;
  }, [frames, currentFrameIndex]);

  // Convert geometry to polygon coordinates for map display
  const radarPolygonCoords = useMemo(() => {
    if (!geometry?.coordinates?.[0] || !Array.isArray(geometry.coordinates[0]))
      return [];

    // geometry.coordinates[0] is an array of [longitude, latitude] pairs
    const coords = geometry.coordinates[0] as unknown as [number, number][];
    return coords.map((coord: [number, number]) => ({
      latitude: coord[1],
      longitude: coord[0],
    }));
  }, [geometry]);

  // Calculate map region based on location
  const mapRegion = useMemo(() => {
    if (!location) return null;

    return {
      latitude: location.coords.latitude,
      longitude: location.coords.longitude,
      latitudeDelta: 0.2, // Slightly wider view to show radar coverage
      longitudeDelta: 0.2,
    };
  }, [location]);

  // Get status color based on data availability
  const getStatusColor = (hasData: boolean) => {
    return hasData ? "rgba(0, 255, 0, 0.8)" : "rgba(255, 165, 0, 0.8)";
  };

  if (!location || !mapRegion) {
    return (
      <View
        className="bg-white rounded-[50px] p-6 items-center justify-center"
        style={{ height }}
      >
        <Text className="text-gray-500 font-semibold">Loading radar...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View
        className="bg-white rounded-[50px] p-6 items-center justify-center"
        style={{ height }}
      >
        <Text className="text-red-500 font-semibold">
          Radar data unavailable
        </Text>
        <Text className="text-gray-500 text-sm mt-2">
          Unable to load weather radar
        </Text>
      </View>
    );
  }

  return (
    <View
      className="bg-white rounded-[50px] overflow-hidden"
      style={{ height }}
    >
      <View className="px-6 py-4 border-b border-[#EDF0F2]">
        <Text className="text-lg font-semibold">Weather Radar</Text>
        <View className="flex-row justify-between items-center mt-1">
          <Text className="text-sm text-gray-500">
            {frames.length > 0
              ? `${currentFrameIndex + 1} of ${frames.length} frames`
              : isLoading
                ? "Loading..."
                : "No data"}
          </Text>
          {currentFrame && (
            <View className="flex-row items-center">
              <View
                className="w-3 h-3 rounded-full mr-2"
                style={{
                  backgroundColor: getStatusColor(currentFrame.hasData),
                }}
              />
              <Text className="text-sm font-medium capitalize">
                {currentFrame.hasData ? "Radar Data" : "No Data"}
              </Text>
            </View>
          )}
        </View>
        {currentFrame && (
          <Text className="text-xs text-gray-400 mt-1">
            {currentFrame.formattedTime} •{" "}
            {currentFrame.hasData ? "Radar Available" : "No Radar"}
          </Text>
        )}
      </View>

      <View className="flex-1">
        {currentFrame?.hasData && currentFrame.radarImageUrl ? (
          // Display radar image overlay
          <View className="flex-1 relative">
            <Image
              source={{ uri: currentFrame.radarImageUrl }}
              style={{
                width: "100%",
                height: "100%",
                resizeMode: "contain",
              }}
            />
            <View className="absolute top-2 right-2 bg-black/50 rounded px-2 py-1">
              <Text className="text-white text-xs">
                {currentFrame.formattedTime}
              </Text>
            </View>
          </View>
        ) : (
          // Fallback to map with coverage area
          <MapView
            style={{ flex: 1 }}
            initialRegion={mapRegion}
            showsUserLocation={true}
            followsUserLocation={false}
            scrollEnabled={true}
            zoomEnabled={true}
            rotateEnabled={false}
          >
            <Marker
              coordinate={{
                latitude: location.coords.latitude,
                longitude: location.coords.longitude,
              }}
              title="Your Location"
              pinColor="#007AFF"
            />

            {/* Radar coverage area */}
            {radarPolygonCoords.length > 0 && currentFrame && (
              <Polygon
                coordinates={radarPolygonCoords}
                fillColor={getStatusColor(currentFrame.hasData)}
                strokeColor="rgba(0, 100, 200, 0.8)"
                strokeWidth={2}
              />
            )}
          </MapView>
        )}
      </View>
    </View>
  );
}

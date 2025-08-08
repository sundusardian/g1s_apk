import type { Games } from "@/types/types";
import { Image } from "expo-image";
import React from "react";
import { Dimensions, StyleSheet, Text, TouchableOpacity, View } from "react-native";

interface GameCardProps {
  game: Games;
  onPress?: () => void;
}

const { width } = Dimensions.get("window");
const CARD_WIDTH = width * 0.3; // Slightly less than half for margins

const GameCard = ({ game, onPress }: GameCardProps) => {
  const handlePress = () => {
    if (onPress) {
      onPress();
    } else {
      // For now, just log the game ID - we'll implement navigation later
      // when we have the proper routes set up
      console.log(`Navigate to game: ${game.id}`);
    }
  };

  return (
    <TouchableOpacity 
      style={styles.card} 
      onPress={handlePress}
      activeOpacity={0.7}
    >
      <View style={styles.imageContainer}>
        <Image
          source={{ uri: game.image }}
          style={styles.image}
          contentFit="cover"
          transition={200}
        />
        {!game.active && <View style={styles.inactiveOverlay} />}
      </View>
      <View style={styles.content}>
        <Text style={styles.name} numberOfLines={2}>
          {game.name}
        </Text>
        {!game.active && (
          <View style={styles.inactiveTag}>
            <Text style={styles.inactiveText}>Inactive</Text>
          </View>
        )}
      </View>
    </TouchableOpacity>
  );
};

export default GameCard;

const styles = StyleSheet.create({
  card: {
    width: CARD_WIDTH,
    backgroundColor: "white",
    borderRadius: 12,
    overflow: "hidden",
    marginBottom: 16,
    elevation: 3,
  },
  imageContainer: {
    position: "relative",
    height: CARD_WIDTH - 24,
    width: "100%",
  },
  image: {
    width: "100%",
    height: "100%",
  },
  inactiveOverlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(0,0,0,0.5)",
  },
  content: {
    padding: 12,
  },
  name: {
    fontSize: 12,
    fontWeight: "600",
    marginBottom: 4,
  },
  inactiveTag: {
    backgroundColor: "#FF3B30",
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 4,
    alignSelf: "flex-start",
    marginTop: 4,
  },
  inactiveText: {
    color: "white",
    fontSize: 12,
    fontWeight: "500",
  },
});

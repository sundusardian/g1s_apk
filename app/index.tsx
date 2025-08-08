import GameCard from "@/components/GameCard";
import VariantsCard from "@/components/VariantsCard";
import { useSupabase } from "@/context/SupabaseProvider";
import { Games } from "@/types/types";
import { Image } from "expo-image";
import { StatusBar } from "expo-status-bar";
import React, { useEffect, useMemo, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Home() {
  const { games, settings, loading, variants } = useSupabase();

  const [selectedGame, setSelectedGame] = useState<Games | null>(null);

  const gameVariants = useMemo(() => {
    if (!selectedGame) return [];
    return variants.filter((variant) => variant.gameId === selectedGame.id);
  }, [selectedGame]);

  useEffect(() => {
    if (games.length > 0 && !selectedGame) {
      setSelectedGame(games[0]);
    }
  }, [games, selectedGame]);

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#0000ff" />
        <Text style={styles.loadingText}>Loading...</Text>
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="auto" />

      {/* Header with logo */}
      {settings?.logoUrl && (
        <Image
          source={{ uri: settings.logoUrl }}
          style={[
            styles.logo,
            {
              borderRadius: 25,
              overflow: "hidden",
              width: 50,
              height: 50,
              alignSelf: "center",
              marginBottom: 10,
            },
          ]}
          contentFit="cover"
        />
      )}

      {/* Banner if available */}
      <View style={[styles.bannerContainer, { paddingHorizontal: 10 }]}>
        <Image
          source={require("../assets/images/g1s_banner.jpg")}
          style={styles.banner}
          contentFit="cover"
        />
      </View>

      {/* Games Grid */}
      <View>
        <FlatList
          data={games}
          renderItem={({ item }) => (
            <GameCard game={item} onPress={() => setSelectedGame(item)} />
          )}
          keyExtractor={(item) => item.id}
          horizontal
          contentContainerStyle={styles.gameList}
          showsHorizontalScrollIndicator={false}
          ListEmptyComponent={
            <View style={styles.emptyContainer}>
              <Text style={styles.emptyText}>No games available</Text>
            </View>
          }
        />
      </View>

      {/* Selected Game Details */}
      <View style={{ flex: 1, borderWidth: 1, borderColor: "#4567b7", margin: 5, padding: 5, borderRadius: 12 }}>
        <FlatList
          data={gameVariants}
          renderItem={({ item }) => <VariantsCard variant={item} />}
          keyExtractor={(item) => item.id}
          contentContainerStyle={{gap:10}}
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={
            <View style={styles.emptyContainer}>
              <Text style={styles.emptyText}>No games available</Text>
            </View>
          }
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  loadingText: {
    fontSize: 18,
    color: "#000",
  },
  header: {
    height: 60,
    justifyContent: "center",
    alignItems: "center",
  },
  logo: {
    width: 100,
    height: 50,
  },
  bannerContainer: {
    height: 170,
    overflow: "hidden",
    borderRadius: 12,
  },
  banner: {
    borderRadius: 12,
    width: "100%",
    height: "100%",
  },
  sectionTitle: {
    fontSize: 24,
    fontWeight: "bold",
    marginHorizontal: 16,
    marginTop: 16,
  },
  gameList: {
    padding: 12,
    gap: 16,
  },
  bottomSection: {
    padding: 16,
  },
  emptyContainer: {
    justifyContent: "center",
    alignItems: "center",
  },
  emptyText: {
    fontSize: 18,
    color: "#000",
  },
  selectedGameContainer: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    padding: 8,
  },
  selectedGameText: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#fff",
  },
});

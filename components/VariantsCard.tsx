import { Variant } from "@/types/types";
import { Image } from "expo-image";
import { useRouter } from "expo-router";
import React from "react";
import { Text, TouchableOpacity, View } from "react-native";

const VariantsCard = ({ variant }: { variant: Variant }) => {
  const router = useRouter();

  const handlePress = () => {
    router.navigate({
      pathname: "/order",
      params: {
        variant_name: variant.name,
        variant_price: variant.price,
        variant_image: variant.image,
        variant_id: variant.id,
        variant_unit: variant.unit,
        variant_amount: variant.amount,
        variant_game_id: variant.gameId,
      },
    });
  };

  return (
    <View
      style={{
        padding: 10,
        backgroundColor: "#fff",
        borderRadius: 12,
        borderWidth: 1,
        borderColor: "#ccc",
        flexDirection: "row",
        alignItems: "center",
        gap: 16,
      }}
    >
      <Image
        source={{ uri: variant.image }}
        style={{ width: 60, height: 60, borderRadius: 10 }}
      />
      <View
        style={{
          flexDirection: "column",
          justifyContent: "space-between",
          gap: 4,
          maxWidth: "40%",
        }}
      >
        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "center",
            gap: 4,
            flexWrap: "wrap",
          }}
        >
          <Text style={{ fontWeight: "bold", fontSize: 16 }}>
            {variant.name} -
          </Text>
          <Text style={{ fontSize: 16, fontWeight: "600" }}>
            {variant.amount} {variant.unit}
          </Text>
        </View>
        <Text style={{ fontSize: 16, fontWeight: "bold" }}>
          Rp. {Intl.NumberFormat("id-ID").format(variant.price)}
        </Text>
      </View>
      <TouchableOpacity
        style={{
          backgroundColor: "#4567b7",
          padding: 8,
          borderRadius: 12,
          marginLeft: "auto",
        }}
      >
        <Text style={{ color: "#fff" }} onPress={handlePress}>
          Pesan Sekarang
        </Text>
      </TouchableOpacity>
    </View>
  );
};

export default VariantsCard;

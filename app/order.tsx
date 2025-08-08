import { useSupabase } from "@/context/SupabaseProvider";
import { PaymentMethod } from "@/types/types";
import { Image } from "expo-image";
import * as Linking from "expo-linking";
import { useLocalSearchParams, useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import {
    Alert,
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const Order = () => {
  const router = useRouter();
  const params = useLocalSearchParams();
  const { paymentMethods, settings } = useSupabase();

  const [accountId, setAccountId] = useState("");
  const [accountName, setAccountName] = useState("");
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState<PaymentMethod | null>(null);
  const [showPaymentOptions, setShowPaymentOptions] = useState(false);

  // Extract params
  const variantName = params.variant_name as string;
  const variantPrice = Number(params.variant_price);
  const variantImage = params.variant_image as string;
  const variantUnit = params.variant_unit as string;
  const variantAmount = Number(params.variant_amount);

  // Format price for display
  const formattedPrice = new Intl.NumberFormat("id-ID").format(variantPrice);

  // Set first payment method as default
  useEffect(() => {
    if (paymentMethods && paymentMethods.length > 0 && !selectedPaymentMethod) {
      setSelectedPaymentMethod(paymentMethods[0]);
    }
  }, [paymentMethods, selectedPaymentMethod]);

  const handleWhatsAppPress = () => {
    if (!accountId || !accountName || !selectedPaymentMethod) {
      Alert.alert("Form tidak lengkap", "Mohon lengkapi semua data sebelum melanjutkan");
      return;
    }

    const whatsappNumber = settings?.whatsappNumber || "";
    if (!whatsappNumber) {
      Alert.alert("Error", "Nomor WhatsApp tidak tersedia");
      return;
    }

    // Create the message text
    const message = `Halo, saya ingin order:

*${variantName.trim()}*
${variantAmount} ${variantUnit.trim()}
Rp ${formattedPrice}

ID Akun: ${accountId}
Nama Akun: ${accountName.trim()}
Pembayaran: ${selectedPaymentMethod.name}

Mohon diproses, terima kasih.`;

    // Encode the message for URL
    const encodedMessage = encodeURIComponent(message);
    
    // Create the WhatsApp URL
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;
    
    // Open WhatsApp
    Linking.openURL(whatsappUrl).catch((err) => {
      Alert.alert("Error", "Tidak dapat membuka WhatsApp");
      console.error("Error opening WhatsApp:", err);
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={{ flex: 1 }}
      >
        <ScrollView contentContainerStyle={styles.scrollContent}>
          {/* Header with back button */}
          <View style={styles.header}>
            <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
              <Text style={styles.backButtonText}>← Kembali</Text>
            </TouchableOpacity>
            <Text style={styles.headerTitle}>Detail Pesanan</Text>
          </View>

          {/* Order Details Card */}
          <View style={styles.orderCard}>
            <View style={styles.orderHeader}>
              <Image
                source={{ uri: variantImage }}
                style={styles.variantImage}
                contentFit="cover"
              />
              <View style={styles.orderInfo}>
                <Text style={styles.variantName}>{variantName}</Text>
                <Text style={styles.variantDetail}>
                  {variantAmount} {variantUnit}
                </Text>
                <Text style={styles.variantPrice}>Rp {formattedPrice}</Text>
              </View>
            </View>
          </View>

          {/* Form Inputs */}
          <View style={styles.formContainer}>
            <Text style={styles.formLabel}>ID Akun</Text>
            <TextInput
              style={styles.input}
              value={accountId}
              onChangeText={setAccountId}
              placeholder="Masukkan ID Akun"
              placeholderTextColor="#999"
            />

            <Text style={styles.formLabel}>Nama Akun</Text>
            <TextInput
              style={styles.input}
              value={accountName}
              onChangeText={setAccountName}
              placeholder="Masukkan Nama Akun"
              placeholderTextColor="#999"
            />

            <Text style={styles.formLabel}>Metode Pembayaran</Text>
            <TouchableOpacity
              style={styles.dropdownButton}
              onPress={() => setShowPaymentOptions(!showPaymentOptions)}
            >
              <Text style={styles.dropdownButtonText}>
                {selectedPaymentMethod ? selectedPaymentMethod.name : "Pilih Metode Pembayaran"}
              </Text>
              <Text style={styles.dropdownIcon}>{showPaymentOptions ? "▲" : "▼"}</Text>
            </TouchableOpacity>

            {showPaymentOptions && (
              <View style={styles.dropdownOptionsContainer}>
                <ScrollView 
                  style={styles.dropdownOptions}
                  nestedScrollEnabled={true}
                  showsVerticalScrollIndicator={true}
                >
                  {paymentMethods
                    .filter(method => method.active)
                    .map((method) => (
                      <TouchableOpacity
                        key={method.id}
                        style={styles.dropdownOption}
                        onPress={() => {
                          setSelectedPaymentMethod(method);
                          setShowPaymentOptions(false);
                        }}
                      >
                        <Text style={styles.dropdownOptionText}>{method.name}</Text>
                      </TouchableOpacity>
                    ))}
                </ScrollView>
              </View>
            )}
          </View>

          {/* WhatsApp Button */}
          <TouchableOpacity style={styles.whatsappButton} onPress={handleWhatsAppPress}>
            <Text style={styles.whatsappButtonText}>Pesan via WhatsApp</Text>
          </TouchableOpacity>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
  },
  scrollContent: {
    padding: 16,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 20,
  },
  backButton: {
    padding: 8,
  },
  backButtonText: {
    fontSize: 16,
    color: "#4567b7",
    fontWeight: "bold",
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: "bold",
    flex: 1,
    textAlign: "center",
    marginRight: 40, // To balance with back button
  },
  orderCard: {
    backgroundColor: "white",
    borderRadius: 12,
    padding: 16,
    marginBottom: 20,
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  orderHeader: {
    flexDirection: "row",
    alignItems: "center",
  },
  variantImage: {
    width: 80,
    height: 80,
    borderRadius: 8,
  },
  orderInfo: {
    marginLeft: 16,
    flex: 1,
  },
  variantName: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 4,
  },
  variantDetail: {
    fontSize: 14,
    color: "#666",
    marginBottom: 4,
  },
  variantPrice: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#4567b7",
  },
  formContainer: {
    backgroundColor: "white",
    borderRadius: 12,
    padding: 16,
    marginBottom: 20,
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  formLabel: {
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: 8,
    color: "#333",
  },
  input: {
    backgroundColor: "#f9f9f9",
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: "#ddd",
  },
  dropdownButton: {
    backgroundColor: "#f9f9f9",
    borderRadius: 8,
    padding: 12,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#ddd",
    marginBottom: 8,
  },
  dropdownButtonText: {
    fontSize: 16,
    color: "#333",
  },
  dropdownIcon: {
    fontSize: 16,
    color: "#666",
  },
  dropdownOptionsContainer: {
    backgroundColor: "white",
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#ddd",
    marginBottom: 16,
    maxHeight: 200,
    overflow: "hidden",
  },
  dropdownOptions: {
    maxHeight: 200,
  },
  dropdownOption: {
    padding: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
  },
  dropdownOptionText: {
    fontSize: 16,
    color: "#333",
  },
  whatsappButton: {
    backgroundColor: "#25D366", // WhatsApp green
    borderRadius: 12,
    padding: 16,
    alignItems: "center",
    marginBottom: 20,
  },
  whatsappButtonText: {
    color: "white",
    fontSize: 18,
    fontWeight: "bold",
  },
});

export default Order;
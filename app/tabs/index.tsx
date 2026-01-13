import {
  Image,
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

import {
  BellRingingIcon,
  BookmarkIcon,
  ChatTeardropIcon,
  MagnifyingGlassIcon,
  SlidersHorizontalIcon,
} from "phosphor-react-native";

import { useRouter } from "expo-router";
import hotelImage from "../../assets/images/hotel01.jpg";

export default function Index() {
  const router = useRouter();

  const HandleDetails = () => {
    router.navigate("/stacks/details");
  };

  return (
    <ScrollView style={styles.container}>
      <StatusBar />
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <ChatTeardropIcon size={30} color="#1ab65c" weight="duotone" />
          <Text style={styles.headerLeftText}>Helia</Text>
        </View>
        <View style={styles.headerRight}>
          <BellRingingIcon size={30} color="#f4f4f4" weight="duotone" />
          <BookmarkIcon size={32} color="#f4f4f4" weight="duotone" />
        </View>
      </View>

      {/* Name */}
      <Text style={styles.userName}>Olá, João</Text>

      {/* Input */}
      <View style={styles.inputContainer}>
        <MagnifyingGlassIcon size={30} color="#757575" weight="duotone" />
        <TextInput
          style={styles.input}
          placeholder="Busque uma casa aqui"
          placeholderTextColor="#757575"
        />
        <SlidersHorizontalIcon size={32} color="#1ab65c" />
      </View>

      {/* Content */}
      <View style={styles.content}>
        <View style={styles.card}>
          <Pressable onPress={HandleDetails} style={styles.cardButton}>
            <Image source={hotelImage} style={styles.cardImage} />
            <View style={styles.cardInfo}>
              <Text style={styles.cardTitle}>Hotel Flamingo</Text>
              <Text style={styles.cardSubTitle}>Girona</Text>
            </View>
          </Pressable>

          <View style={styles.cardInfoBuy}>
            <Text style={styles.cardInfoBuyText}>R$ 250,00</Text>

            <BookmarkIcon size={32} color="#f4f4f4" weight="duotone" />
          </View>
        </View>

        <View style={styles.card}>
          <Pressable onPress={HandleDetails} style={styles.cardButton}>
            <Image source={hotelImage} style={styles.cardImage} />
            <View style={styles.cardInfo}>
              <Text style={styles.cardTitle}>Hotel Flamingo</Text>
              <Text style={styles.cardSubTitle}>Girona</Text>
            </View>
          </Pressable>

          <View style={styles.cardInfoBuy}>
            <Text style={styles.cardInfoBuyText}>R$ 250,00</Text>

            <BookmarkIcon size={32} color="#f4f4f4" weight="duotone" />
          </View>
        </View>

        <View style={styles.card}>
          <Pressable onPress={HandleDetails} style={styles.cardButton}>
            <Image source={hotelImage} style={styles.cardImage} />
            <View style={styles.cardInfo}>
              <Text style={styles.cardTitle}>Hotel Flamingo</Text>
              <Text style={styles.cardSubTitle}>Girona</Text>
            </View>
          </Pressable>

          <View style={styles.cardInfoBuy}>
            <Text style={styles.cardInfoBuyText}>R$ 250,00</Text>

            <BookmarkIcon size={32} color="#f4f4f4" weight="duotone" />
          </View>
        </View>
      </View>
    </ScrollView>
  );
}

// Estilos
export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#181a20",
    paddingHorizontal: 20,
  },
  header: {
    flexDirection: "row",
    marginTop: 40,
    justifyContent: "space-between",
  },
  headerLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  headerRight: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  headerLeftText: {
    color: "#f4f4f4",
    fontSize: 24,
    fontWeight: "800",
  },
  userName: {
    paddingTop: 30,
    paddingBottom: 30,
    color: "#f4f4f4",
    fontSize: 25,
    fontWeight: "800",
  },
  inputContainer: {
    width: "100%",
    height: 56,
    backgroundColor: "#1f222a",
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 12,
    paddingHorizontal: 20,
    gap: 10,
    marginBottom: 20,
  },
  input: {
    flex: 1,
    color: "#f4f4f4",
  },
  content: {
    width: "100%",
    gap: 20,
  },
  card: {
    width: "100%",
    height: 120,
    borderRadius: 12,
    backgroundColor: "#1f222a",
    paddingHorizontal: 10,
    paddingVertical: 15,
    alignItems: "center",
    justifyContent: "space-between",
    flexDirection: "row",
  },
  cardButton: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 10,
  },
  cardImage: {
    width: 90,
    height: 90,
    borderRadius: 12,
  },
  cardInfo: {
    height: "100%",
    gap: 10,
  },
  cardTitle: {
    color: "#f4f4f4",
    fontSize: 16,
    fontWeight: "400",
  },
  cardSubTitle: {
    color: "#f4f4f4",
    fontSize: 14,
    fontWeight: "300",
  },
  cardInfoBuy: {
    height: "100%",
    alignItems: "flex-end",
    justifyContent: "space-between",
  },
  cardInfoBuyText: {
    color: "#1ac65c",
    fontSize: 18,
    fontWeight: "900",
  },
});

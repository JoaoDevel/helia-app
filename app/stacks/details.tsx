import {
  ArrowLeftIcon,
  BookmarkIcon,
  DotsThreeIcon,
  MapPinIcon,
} from "phosphor-react-native";
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

export default function Details() {
  return (
    <View style={styles.container}>
      {/* Header  */}
      <View style={styles.header}>
        <Image
          source={require("../../assets/images/hotel01.jpg")}
          style={styles.headerImage}
        />

        {/* Header Info */}
        <View style={styles.headerInfo}>
          {/* Header Button Left */}
          <TouchableOpacity>
            <ArrowLeftIcon size={32} color="#f4f4f4" />
          </TouchableOpacity>

          {/* Header Button Right */}
          <View style={styles.headerButtonRight}>
            <TouchableOpacity>
              <BookmarkIcon size={32} color="#f4f4f4" />
            </TouchableOpacity>
            <TouchableOpacity>
              <DotsThreeIcon size={32} color="#f4f4f4" />
            </TouchableOpacity>
          </View>
        </View>
      </View>

      {/* Hotel Name */}
      <Text style={styles.titleName}>Hotel Flamingo</Text>

      {/* Hotel Address */}
      <View style={styles.contentAddress}>
        <MapPinIcon size={32} color="#1ab65c" />
        <Text style={styles.textAddress}>
          Av. Paulista, 1234 - São Paulo - SP
        </Text>
      </View>

      {/* Separator */}
      <View style={styles.separator}></View>

      {/* Content Gallery */}
      <View style={styles.contentGallery}>
        <Text style={styles.textGalleryLeft}>Galeria de Fotos</Text>
        <Text style={styles.textGalleryRight}>Ver todas</Text>
      </View>

      {/* Content Gallery Images */}
      <ScrollView horizontal style={styles.contentGalleryImages}>
        <Image
          source={require("../../assets/images/hotel01.jpg")}
          style={styles.contentImage}
        />
        <Image
          source={require("../../assets/images/hotel02.jpg")}
          style={styles.contentImage}
        />
        <Image
          source={require("../../assets/images/hotel03.jpg")}
          style={styles.contentImage}
        />
        <Image
          source={require("../../assets/images/hotel03.jpg")}
          style={styles.contentImage}
        />
      </ScrollView>

      <View style={styles.footer}>
        <View style={styles.footerText}>
          <Text style={{ fontSize: 32, fontWeight: "bold", color: "#1ab65c" }}>
            $ 200,00
          </Text>
          <Text style={{ fontSize: 12, color: "#f4f4f4", fontWeight: "400" }}>
            / mês
          </Text>
        </View>

        <TouchableOpacity style={styles.button}>
          <Text style={styles.buttonText}>Sign in</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#181a20",
  },
  header: {
    width: "100%",
    height: "40%",
  },
  headerImage: {
    width: "100%",
    height: "100%",
    position: "absolute",
  },
  headerInfo: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 30,
    paddingTop: 60,
  },
  headerButtonRight: {
    flexDirection: "row",
    gap: 10,
  },
  titleName: {
    color: "#f4f4f4",
    fontSize: 36,
    fontWeight: "bold",
    paddingHorizontal: 30,
    paddingTop: 20,
  },
  contentAddress: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    paddingHorizontal: 30,
    paddingTop: 20,
  },
  textAddress: {
    color: "#f4f4f4",
    fontSize: 16,
  },
  separator: {
    height: 1,
    backgroundColor: "#757575",
    marginHorizontal: 30,
    marginTop: 20,
  },
  contentGallery: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 30,
    paddingTop: 20,
  },
  textGalleryLeft: {
    color: "#f4f4f4",
    fontSize: 18,
    fontWeight: "bold",
  },
  textGalleryRight: {
    color: "#1ab65c",
    fontSize: 14,
    fontWeight: "bold",
  },
  contentGalleryImages: {
    paddingHorizontal: 30,
    paddingTop: 14,
    gap: 10,
  },
  contentImage: {
    width: 100,
    height: 100,
    borderRadius: 12,
    marginRight: 10,
  },
  footer: {
    width: "100%",
    borderWidth: 1,
    borderRightColor: "#757575",
    borderLeftColor: "#757575",
    borderTopColor: "#757575",
    height: 110,
    borderTopRightRadius: 26,
    borderTopLeftRadius: 26,
    paddingHorizontal: 20,
    paddingTop: 17,
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 10,
  },
  footerText: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  button: {
    backgroundColor: "#1ab55c",
    flex: 1,
    height: 56,
    borderRadius: 38,
    alignItems: "center",
    justifyContent: "center",
  },

  buttonText: {
    color: "#f4f4f4",
    fontSize: 16,
    fontWeight: "bold",
  },
});

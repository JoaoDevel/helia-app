import ProfileOptions from "@/components/ProfileOptions";
import {
  BellIcon,
  ChatsTeardropIcon,
  CreditCardIcon,
  DotsThreeIcon,
  EyeIcon,
  InfoIcon,
  PencilSimpleIcon,
  ShieldIcon,
  SignOutIcon,
  UserIcon,
} from "phosphor-react-native";
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

export default function Profile() {
  return (
    <View style={styles.container}>
      {/* header */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <ChatsTeardropIcon size={32} color="#1ab65c" />
          <Text style={styles.title}>Perfil</Text>
        </View>

        <DotsThreeIcon size={32} color="#f4f4f4" />
      </View>

      {/* content profile */}
      <View style={styles.contentProfile}>
        <View>
          <Image
            source={require("../../assets/images/foto_rosto.png")}
            style={styles.avatar}
          />
          <TouchableOpacity style={styles.editButton}>
            <PencilSimpleIcon size={20} color="#fff" weight="bold" />
          </TouchableOpacity>
        </View>

        <Text style={styles.name}>João Vitor</Text>
        <Text style={styles.email}>joaoVitor@gmail.com</Text>
      </View>

      {/* separator */}
      <View style={styles.separator}></View>

      {/* options */}
      <ScrollView contentContainerStyle={styles.optionContent}>
        <ProfileOptions
          icon={<UserIcon size={24} color="#f4f4f4" weight="bold" />}
          label="Edit Profile"
          onPress={() => console.log("Minha mensagens pressed")}
        />
        <ProfileOptions
          icon={<CreditCardIcon size={24} color="#f4f4f4" weight="bold" />}
          label="Payment"
          onPress={() => console.log("Minha mensagens pressed")}
        />
        <ProfileOptions
          icon={<BellIcon size={24} color="#f4f4f4" weight="bold" />}
          label="Notifications"
          onPress={() => console.log("Minha mensagens pressed")}
        />
        <ProfileOptions
          icon={<ShieldIcon size={24} color="#f4f4f4" weight="bold" />}
          label="Security"
          onPress={() => console.log("Minha mensagens pressed")}
        />
        <ProfileOptions
          icon={<InfoIcon size={24} color="#f4f4f4" weight="bold" />}
          label="Help"
          onPress={() => console.log("Minha mensagens pressed")}
        />
        <ProfileOptions
          icon={<EyeIcon size={24} color="#f4f4f4" weight="bold" />}
          label="Dark Theme"
          onPress={() => console.log("Minha mensagens pressed")}
        />
        <ProfileOptions
          icon={<SignOutIcon size={24} color="#f4f4f4" weight="bold" />}
          label="Logout"
          onPress={() => console.log("Minha mensagens pressed")}
        />
      </ScrollView>
    </View>
  );
}

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#181a20",
    paddingHorizontal: 20,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 40,
    paddingTop: 20,
  },
  headerLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  title: {
    color: "#f4f4f4",
    fontSize: 24,
    fontWeight: "bold",
  },
  contentProfile: {
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 30,
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 100,
  },
  name: {
    color: "#f4f4f4",
    fontSize: 24,
    fontWeight: "bold",
    marginTop: 10,
  },
  email: {
    color: "#a1a1aa",
    fontSize: 16,
    fontWeight: "400",
  },
  editButton: {
    position: "absolute",
    bottom: 0,
    right: 0,
    backgroundColor: "#1ab65c",
    width: 30,
    height: 30,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
  },
  separator: {
    height: 1,
    backgroundColor: "#757575",
    marginTop: 20,
    marginBottom: 20,
  },
  optionContent: {
    marginBottom: 80,
  },
});

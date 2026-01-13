import {
  ArrowLeftIcon,
  EnvelopeIcon,
  LockKeyIcon,
} from "phosphor-react-native";
import {
  Image,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

import { useRouter } from "expo-router";
import apple from "../../assets/icons/apple.png";
import facebook from "../../assets/icons/facebook.png";
import google from "../../assets/icons/google.png";

export default function Login() {
  const router = useRouter();

  const HandleHome = () => {
    router.navigate("/tabs");
  };

  return (
    <View style={styles.container}>
      {/* Seta para voltar */}
      <TouchableOpacity style={styles.header}>
        <ArrowLeftIcon size={32} color="#f4f4f4" weight="regular" />
      </TouchableOpacity>

      <Text style={styles.title}>Create your count</Text>

      {/* Formulario de login */}
      <View style={styles.content}>
        {/* email */}
        <View style={styles.contentInput}>
          <EnvelopeIcon size={32} color="#757575" />
          <TextInput
            placeholder="your email"
            style={styles.input}
            placeholderTextColor="#757575"
          />
        </View>

        {/* senha */}
        <View style={styles.contentInput}>
          <LockKeyIcon size={32} color="#757575" />
          <TextInput
            placeholder="your password"
            style={styles.input}
            placeholderTextColor="#757575"
          />
        </View>
      </View>

      {/* botao de entrar */}
      <TouchableOpacity onPress={HandleHome} style={styles.buttonSignIn}>
        <Text style={styles.buttonSignInText}>Sign in</Text>
      </TouchableOpacity>

      {/* separador */}
      <View style={styles.containerSeparator}>
        <View style={styles.separator}></View>
        <Text style={styles.separatorText}>our continue with</Text>
        <View style={styles.separator}></View>
      </View>

      {/* Entrar com midias sociais */}
      <View style={styles.containerMedia}>
        {/* botao do facebook */}
        <View style={styles.buttonMedia}>
          <Image source={facebook} style={styles.imageMedia} />
        </View>
        {/* botao do google */}
        <View style={styles.buttonMedia}>
          <Image source={google} style={styles.imageMedia} />
        </View>
        {/* botao do apple */}
        <View style={styles.buttonMedia}>
          <Image source={apple} style={styles.imageMedia} />
        </View>
      </View>

      {/* footer */}
      <View style={styles.footer}>
        <Text style={styles.footerText}>already have an account?</Text>
        <TouchableOpacity>
          <Text style={styles.footerButton}>Click here!</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#181a20",
    alignItems: "center",
    paddingHorizontal: 20,
  },
  header: {
    alignSelf: "flex-start",
    marginTop: 60,
  },
  title: {
    color: "#f4f4f4",
    marginTop: 50,
    fontSize: 27,
    fontWeight: "600",
    alignSelf: "flex-start",
  },
  content: {
    width: "100%",
    marginTop: 50,
    alignItems: "center",
    gap: 20,
  },
  contentInput: {
    width: "100%",
    height: 56,
    backgroundColor: "#1f222a",
    borderRadius: 10,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 20,
    gap: 10,
  },
  input: {
    flex: 1,
    color: "#757575",
    fontSize: 16,
  },
  buttonSignIn: {
    backgroundColor: "#1ab55c",
    width: "100%",
    height: 56,
    borderRadius: 38,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 40,
  },
  buttonSignInText: {
    color: "#f4f4f4",
    fontSize: 18,
    fontWeight: "600",
  },
  containerSeparator: {
    width: "100%",
    marginTop: 50,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
  },
  separator: {
    height: 1,
    backgroundColor: "#757575",
    flex: 1,
  },
  separatorText: {
    color: "#f4f4f4",
    fontSize: 16,
    fontWeight: "400",
  },
  containerMedia: {
    marginTop: 50,
    flexDirection: "row",
    gap: 15,
  },
  buttonMedia: {
    width: 100,
    height: 60,
    backgroundColor: "#1f222a",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 10,
  },
  imageMedia: {
    width: 35,
    height: 35,
  },
  footer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    marginTop: 50,
  },
  footerText: {
    color: "#f4f4f4",
    fontSize: 16,
    fontWeight: "600",
  },
  footerButton: {
    color: "#1ab55c",
    fontSize: 15,
    fontWeight: "400",
  },
});

import { useRouter } from "expo-router";
import { useEffect } from "react";
import Login from "./stacks/login";

export default function Index() {
  // Obtém o roteador para navegação
  const router = useRouter();
  // Se o usuário estiver logado, redireciona para a tela de tabs , senão mostra a tela de login
  useEffect(() => {
    const timeout = setTimeout(() => {
      const isLoggedIn = true; // por enquanto, simula que o usuário não está logado ou não

      if (isLoggedIn) {
        router.navigate("/tabs");
      } else {
        return <Login />;
      }
    }, 1000);

    return () => clearTimeout(timeout);
  }, []);

  return <Login />;
}

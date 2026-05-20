import { StyleSheet } from "react-native";

export const estilos = StyleSheet.create({
  fundo: { flex: 1, padding: 18, backgroundColor: "darkseagreen" },
  cabecalho: { alignItems: "center", marginBottom: 18 },
  logo: { width: 70, height: 70, marginBottom: 10, borderRadius: 12 },
  imgLista: { width: 120, height: 120, marginVertical: 8 },
  titulo: { fontSize: 30, fontWeight: "700", color: "white" },
  subtitulo: { fontSize: 20, color: "orange", marginTop: 6 },
  conteudo: { flex: 1, marginTop: 10 },
  input: { backgroundColor: "lemonchiffon", padding: 12, borderRadius: 8, marginVertical: 8 },
  botao: { backgroundColor: "darkred", paddingVertical: 10, paddingHorizontal: 24, borderRadius: 6, alignSelf: "center", marginVertical: 10 },
  botaoTexto: { color: "white", fontWeight: "700" },
  cabecalhoLista: { backgroundColor: "lightgray", paddingVertical: 8, paddingHorizontal: 10, borderRadius: 8, marginTop: 12 },
  cabTexto: { fontSize: 16, fontWeight: "700" },
  item: { backgroundColor: "white", padding: 12, marginVertical: 8, borderRadius: 8 },
  nome: { fontSize: 16 },
  rodape: { flexDirection: "row", alignItems: "center", padding: 10, backgroundColor: "white", borderRadius: 8, marginTop: 12 },
  avatar: { width: 48, height: 48, borderRadius: 24, backgroundColor: "#0f3340", alignItems: "center", justifyContent: "center", marginRight: 10 },
  avatarTexto: { color: "white", fontWeight: "700" },
  autor: { fontSize: 16 },
  data: { fontSize: 14, color: "gray", marginLeft: 8 }
});

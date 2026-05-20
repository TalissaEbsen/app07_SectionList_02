import React from "react";
import { View } from "react-native";
import { estilos } from "./src/styleSheet/estilos";
import Cabecalho from "./src/componentes/Cabecalho";
import Conteudo from "./src/componentes/Conteudo";
import Rodape from "./src/componentes/Rodape";

function App() {
  return (
    <View style={estilos.fundo}>
      <Cabecalho />
      <Conteudo />
      <Rodape />
    </View>
  );
}

export default App;

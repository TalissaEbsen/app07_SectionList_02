import React from "react";
import { View, Text, Image } from "react-native";
import { estilos } from "../styleSheet/estilos";

function Cabecalho() {
  return (
    <View style={estilos.cabecalho}>
      <Text style={estilos.titulo}>MINHA LISTA</Text>
      <Image source={require("../img/listadetarefa.png")} style={estilos.imgLista} />
      <Text style={estilos.subtitulo}>Lista de Tarefas</Text>
    </View>
  );
}

export default Cabecalho;

import React from "react";
import { View, Text, Image } from "react-native";
import { estilos } from "../styleSheet/estilos";

function Rodape() {
  return (
    <View style={estilos.rodape}>
      <Image source={require("../img/logo.jpg")} style={estilos.avatar} />
      <View style={{flex:1}}>
        <Text style={estilos.autor}>Bruno, Talissa e Willy</Text>
      </View>
      <Text style={estilos.data}>20/05/2026</Text>
    </View>
  );
}

export default Rodape;

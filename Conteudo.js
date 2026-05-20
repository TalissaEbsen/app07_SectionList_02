import React, { useState } from "react";
import { View, Text, TextInput, SectionList, TouchableOpacity, Alert } from "react-native";
import { estilos } from "../styleSheet/estilos";

function Conteudo() {
  const [tarefa, setTarefa] = useState("");
  const [data, setData] = useState("");
  const [tarefas, setTarefas] = useState([]);

  function adicionarTarefa() {
    if (tarefa.trim() === "" || data.trim() === "") return;

    // Verifica se já existe seção para a data
    const index = tarefas.findIndex(sec => sec.title === data);
    let novasTarefas = [...tarefas];

    if (index >= 0) {
      novasTarefas[index].data.push({ id: Date.now().toString(), nome: tarefa });
    } else {
      novasTarefas.push({
        title: data,
        data: [{ id: Date.now().toString(), nome: tarefa }]
      });
      // Ordena por data crescente
      novasTarefas.sort((a, b) => a.title.localeCompare(b.title));
    }

    setTarefas(novasTarefas);
    setTarefa("");
    setData("");
  }

  function excluirTarefa(item, sectionIndex, itemIndex) {
    Alert.alert(
      "Excluir tarefa",
      `Deseja excluir "${item.nome}"?`,
      [
        { text: "Não", style: "cancel" },
        {
          text: "Sim",
          onPress: () => {
            let novasTarefas = [...tarefas];
            novasTarefas[sectionIndex].data.splice(itemIndex, 1);
            if (novasTarefas[sectionIndex].data.length === 0) {
              novasTarefas.splice(sectionIndex, 1);
            }
            setTarefas(novasTarefas);
          }
        }
      ]
    );
  }

  function mostraItem({ item, index, section }) {
    const sectionIndex = tarefas.findIndex(sec => sec.title === section.title);
    return (
      <TouchableOpacity
        style={estilos.item}
        onPress={() => excluirTarefa(item, sectionIndex, index)}
      >
        <Text style={estilos.nome}>{item.nome}</Text>
      </TouchableOpacity>
    );
  }

  function mostraCabecalhoLista({ section }) {
    return (
      <View style={estilos.cabecalhoLista}>
        <Text style={estilos.cabTexto}>{section.title}</Text>
      </View>
    );
  }

  return (
    <View style={estilos.conteudo}>
      <TextInput style={estilos.input} placeholder="Digite a tarefa" value={tarefa} onChangeText={setTarefa} />
      <TextInput style={estilos.input} placeholder="Data (ex: 10/05/2026)" value={data} onChangeText={setData} />
      <TouchableOpacity style={estilos.botao} onPress={adicionarTarefa}>
        <Text style={estilos.botaoTexto}>Adicionar</Text>
      </TouchableOpacity>

      <SectionList sections={tarefas} keyExtractor={item => item.id} renderItem={mostraItem} renderSectionHeader={mostraCabecalhoLista} contentContainerStyle={{paddingBottom:20}} />
    </View>
  );
}

export default Conteudo;

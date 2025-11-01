import { useLocalSearchParams } from "expo-router"
import { useEffect, useState } from "react";
import { View, Text, TextInput, StyleSheet, Alert, TouchableOpacity } from "react-native";
import { useSQLiteContext } from 'expo-sqlite';
import { router } from "expo-router"

type Despesa = {
  id: number,
  nome: string,
  valor: number
}


function EditarDespesa() {
  const db = useSQLiteContext();
  const { id } = useLocalSearchParams();
  const [despesa, setDespesa] = useState<Despesa | null>(null);
  const [nome, setNome] = useState<string>('');
  const [valor, setValor] = useState<string>('');

  async function carregaDespesa() {
    const resultado = await db.getFirstAsync("select * from despesas where id = ?", [parseFloat(id as string)])
    setDespesa(resultado as Despesa)
  }

  async function salvarEdicaoDespesa() {
    try {
      if (!despesa) return; 

      await db.runAsync("update despesas set nome = ?, valor = ? where id = ?", [nome, parseFloat(valor), despesa.id])
      Alert.alert("Despesa salva com sucesso!")
      router.back();
    } catch (error) {
      Alert.alert("Erro ao tentar salvar despesa.")
    }
  }



  async function excluirDespesa() {
    Alert.alert(
      "Confirmar exclusão",
      "Tem certeza que deseja excluir esta despesa?",
      [
        {
          text: "Cancelar",
          style: "cancel", // iOS mostra em negrito o botão de cancel
        },
        {
          text: "Excluir",
          style: "destructive", // vermelho no iOS
          onPress: async () => {
            if (!despesa) return; // evita erro de null

            try {
              await db.runAsync("DELETE FROM despesas WHERE id = ?", [despesa.id]);
              Alert.alert("Despesa excluída com sucesso!");
              router.back(); // volta pra tela anterior após excluir
            } catch (error) {
              Alert.alert("Erro ao tentar excluir despesa.");
            }
          },
        },
      ],
      { cancelable: true } // permite fechar tocando fora
    );
  }


  useEffect(() => {
    carregaDespesa();

  }, []);

  useEffect(() => {

    if (despesa) {
      setNome(despesa.nome);
      setValor(String(despesa.valor));
    }
  }, [despesa]);

  if (!despesa) {
    return <Text>Carregando...</Text>;
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.titulo} >Editar Despesa</Text>
      </View>

      <View style={styles.form}>
        <Text style={styles.label}>Nome:</Text>
        <TextInput
          value={nome}
          onChangeText={setNome}
          style={styles.input}>
        </TextInput>

        <Text style={styles.label}>Valor:</Text>
        <TextInput
          value={String(valor)}
          onChangeText={setValor}
          style={styles.input}>
        </TextInput>
      </View>

      <TouchableOpacity onPress={salvarEdicaoDespesa}>
        <Text style={[styles.botao, { backgroundColor: '#237ffa', top: 248, right: 100 }]}>salvar</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={excluirDespesa}>
        <Text style={[styles.botao, { backgroundColor: 'red', top: 200, left: 100 }]}>Excluir</Text>
      </TouchableOpacity>
    </View>
  )

}

export default EditarDespesa


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFF", // fundo cinza
    alignItems: "center",

  },
  header: {
    backgroundColor: "#237ffa",
    width: "100%",
    paddingVertical: 100,
    alignItems: "center",
    borderBottomLeftRadius: 25,
    borderBottomRightRadius: 25,
  },
  titulo: {
    color: "#fff",
    fontSize: 45,
    fontWeight: "bold",
  },
  form: {
    marginTop: 40,
    width: "85%",
  },
  label: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 8,
    color: "#333",
  },
  input: {
    backgroundColor: "#c5c5c5",
    borderRadius: 25,
    height: 45,
    paddingHorizontal: 15,
    marginBottom: 20,
    fontSize: 16,
    color: "#333",
  },
  botao: {
    padding: 10,
    borderRadius: 20,
    width: 130,
    textAlign: 'center',
    fontSize: 20,
    fontWeight: 'bold'
  },

})

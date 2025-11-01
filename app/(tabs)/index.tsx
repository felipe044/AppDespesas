import { useEffect, useState, useCallback } from "react";
import {Text, View, TouchableOpacity, ScrollView, StyleSheet} from "react-native";
import { useSQLiteContext } from "expo-sqlite";
import { router } from "expo-router";
import { useFocusEffect } from "@react-navigation/native";
import { Ionicons } from "@expo/vector-icons";

type Despesa = {
  id: number;
  nome: string;
  valor: number;
};

export default function TelaHome() {
  const db = useSQLiteContext();
  const [despesas, setDespesas] = useState<Despesa[]>([]);

  async function carregarDespesas() {
    const resultado = await db.getAllAsync("SELECT * FROM despesas");
    setDespesas(resultado as Despesa[]);
  }

  useFocusEffect(
    useCallback(() => {
      carregarDespesas();
    }, [])
  );

  return (
    <View style={styles.container}>
      {/* Cabeçalho */}
      <View style={styles.header}>
        <Text style={styles.titulo}>Meus Gastos</Text>
      </View>

      {/* Corpo branco */}
      <View style={styles.corpo}>
        <View style={styles.cabecalhoLista}>
          <Text style={styles.labelColuna}>Despesas:</Text>
          <Text style={[styles.labelColuna, {paddingRight: 120}]}>Custo:</Text>
        </View>

        <ScrollView contentContainerStyle={{ paddingBottom: 100 }}>
          {despesas.map((item) => (
            <View key={item.id} style={styles.linha}>
              <Text style={styles.itemNome}>{item.nome}</Text>
              <Text style={styles.itemValor}>
                R$ {item.valor.toFixed(2).replace(".", ",")}
              </Text>

              <TouchableOpacity
                style={styles.botaoEditar}
                onPress={() => router.push(`/editarDespesa?id=${item.id}`)}
              >
                <Ionicons name="create-outline" size={18} color="#fff" />
              </TouchableOpacity>
            </View>
          ))}
        </ScrollView>
      </View>

      {/* Botão de adicionar despesa */}
      <TouchableOpacity
        onPress={() => router.push("/novaDespesa") }
        style={styles.addDespesa}
      >
        <Text style={styles.textoBotaoAddDespesa}>Adicionar despesa</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#237ffa",
    alignItems: "center",
  },
  header: {
    width: "100%",
    alignItems: "center",
    paddingTop: 60,
    paddingBottom: 40,
  },
  titulo: {
    fontSize: 36,
    fontWeight: "bold",
    color: "#fff",
  },
  corpo: {
    flex: 1,
    backgroundColor: "#fff",
    width: "100%",
    borderTopLeftRadius: 40,
    borderTopRightRadius: 40,
    paddingVertical: 30,
    paddingHorizontal: 25,
  },
  cabecalhoLista: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 10,
    paddingHorizontal: 10,
  },
  labelColuna: {
    fontWeight: "bold",
    fontSize: 18,
  },
  linha: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "#fff",
    marginBottom: 10,
    paddingHorizontal: 10,
  },
  itemNome: {
    fontSize: 16,
    width: "40%",
  },
  itemValor: {
    fontSize: 16,
    width: "30%",
  },
  botaoEditar: {
    backgroundColor: "#237ffa",
    borderRadius: 8,
    width: 35,
    height: 30,
    justifyContent: "center",
    alignItems: "center",
  },
  addDespesa: {
    position: "absolute",
    bottom: 30,
    alignSelf: "center",
    backgroundColor: "#237ffa",
    borderRadius: 10,
    paddingVertical: 10,
    paddingHorizontal: 30,
  },
  textoBotaoAddDespesa: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#fff",
  },
});

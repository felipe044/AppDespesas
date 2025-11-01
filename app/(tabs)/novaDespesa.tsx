import { View, Button, TextInput, Text, StyleSheet, Alert, TouchableOpacity } from "react-native"
import { useState, useEffect } from "react";
import { useSQLiteContext } from 'expo-sqlite';
import { router } from "expo-router"

function NovaDespesa() {
    const [nome, setNome] = useState('')
    const [valor, setValor] = useState('')

    const db = useSQLiteContext();

    async function adicionarDespesa() {
        if (!nome || !valor) {
            Alert.alert("Erro", "Preencha todos os campos!")
            return;
        }

        const existe = await db.getFirstAsync("SELECT * FROM despesas where nome = ?", [nome])

        if (existe) {
            Alert.alert("Despesa " + nome + " já existe.")
            return;
        }

        await db.runAsync(
            'INSERT INTO despesas (nome, valor) VALUES (?, ?)',
            [nome, parseFloat(valor)]
        );

        Alert.alert('Sucesso', 'Despesa salva com sucesso!');
        router.back(); // volta para a tela anterior
    }

    useEffect(()=>{
        
    }, [])

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.titulo}>Nova Despesa</Text>
            </View>

            <View style={styles.form}>
                <Text style={styles.label}>Nome:</Text>
                <TextInput
                    placeholder="Digite o nome da despesa"
                    value={nome}
                    style={styles.input}
                    onChangeText={setNome}
                />

                <Text style={styles.label}>Valor:</Text>
                <TextInput
                    placeholder="Digite o valor da despesa"
                    value={valor}
                    style={styles.input}
                    onChangeText={setValor}
                />
            </View>

            {/* botão fora do form */}
            <TouchableOpacity style={styles.addDespesa} onPress={adicionarDespesa}>
                <Text style={styles.textoBotaoSalvar}>Salvar</Text>
            </TouchableOpacity>
        </View>
    );


}

export default NovaDespesa;


const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#FFF",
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
        width: 180,
        textAlign: "center",
        fontSize: 20,
        fontWeight: "bold",
        backgroundColor: "#237ffa",
        color: "#fff",
        marginTop: 40,
        position: "absolute",

    },

    addDespesa: {
        position: "absolute",
        bottom: 40,
        backgroundColor: "#237ffa",
        borderRadius: 25,
        paddingVertical: 15,
        paddingHorizontal: 50,
        alignSelf: "center",
    },

    textoBotaoSalvar: {
        fontSize: 18,
        fontWeight: "bold",
        color: "#fff",
    },
});

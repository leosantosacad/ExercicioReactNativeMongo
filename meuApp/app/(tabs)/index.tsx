import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  Alert
} from 'react-native';

export default function App() {
  const [meta, setMeta] = useState('');
  const [lista, setLista] = useState([]);

  // URL da sua API
  const API = 'https://jubilant-sniffle-5gprpv49q947fpvjw-3000.app.github.dev/tarefas';

  async function carregar() {
    console.log("🔍 [GET] 1. Tentando buscar metas no banco...");
    try {
      const res = await fetch(API);
      console.log("🔍 [GET] 2. Status da resposta:", res.status); // Tem que ser 200
      
      const data = await res.json();
      console.log("🔍 [GET] 3. Dados que chegaram do servidor:", data);
      
      setLista(data);
    } catch (error) {
      console.error("❌ [ERRO GET] Falha ao conectar com a API:", error);
    }
  }

  useEffect(() => {
    console.log("🚀 App iniciou, chamando carregar()...");
    carregar();
  }, []);

  async function adicionarMeta() {
    if (!meta.trim()) return;
    
    console.log("📝 [POST] A. Tentando salvar a meta:", meta);

    try {
      const res = await fetch(API, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ titulo: meta })
      });
      
      console.log("📝 [POST] B. Status da resposta ao salvar:", res.status); // Tem que ser 200 ou 201
      
      const respostaDoServidor = await res.json();
      console.log("📝 [POST] C. Servidor respondeu com:", respostaDoServidor);

      setMeta('');
      carregar();
    } catch (error) {
      console.error("❌ [ERRO POST] Falha ao enviar para a API:", error);
    }
  }

  async function marcarConcluida(id, statusAtual) {
    try {
      await fetch(`${API}/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ concluida: !statusAtual })
      });
      carregar();
    } catch (error) {
      console.error("❌ [ERRO PUT]:", error);
    }
  }

  function removerMeta(id) {
    Alert.alert("Remover", "Deseja excluir esta meta?", [
      { text: "Cancelar" },
      {
        text: "Excluir",
        onPress: async () => {
          try {
            await fetch(`${API}/${id}`, { method: 'DELETE' });
            carregar(); 
          } catch (error) {
            console.error("❌ [ERRO DELETE]:", error);
          }
        }
      }
    ]);
  }

  const concluidas = lista.filter(item => item.concluida).length;

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Metas 2026</Text>

      <TextInput
        style={styles.input}
        placeholder="Digite sua meta..."
        value={meta}
        onChangeText={setMeta}
      />

      <TouchableOpacity style={styles.botao} onPress={adicionarMeta}>
        <Text style={styles.botaoTexto}>Adicionar</Text>
      </TouchableOpacity>

      <Text style={styles.contador}>
        Concluídas: {concluidas} / {lista.length}
      </Text>

      <FlatList
        data={lista}
        keyExtractor={item => item._id}
        renderItem={({ item }) => (
          <TouchableOpacity
            onPress={() => marcarConcluida(item._id, item.concluida)}
            onLongPress={() => removerMeta(item._id)}
            style={[
              styles.item,
              { backgroundColor: item.concluida ? '#22c55e' : '#ef4444' }
            ]}
          >
            <Text style={[
              styles.texto,
              item.concluida && styles.textoConcluido
            ]}>
              {item.titulo}
            </Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#f1f5f9' },
  titulo: { fontSize: 26, marginBottom: 15, fontWeight: 'bold', textAlign: 'center', marginTop: 40 },
  input: { borderWidth: 1, borderColor: '#ccc', padding: 12, borderRadius: 8, marginBottom: 10, backgroundColor: '#fff' },
  botao: { backgroundColor: '#2563eb', padding: 12, alignItems: 'center', borderRadius: 8, marginBottom: 20 },
  botaoTexto: { color: 'white', fontWeight: 'bold' },
  contador: { fontSize: 18, marginBottom: 10, textAlign: 'center' },
  item: { padding: 15, marginBottom: 10, borderRadius: 8 },
  texto: { color: 'white', fontSize: 16 },
  textoConcluido: { textDecorationLine: 'line-through', opacity: 0.7 },
}); 
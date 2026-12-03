import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  ActivityIndicator,
  RefreshControl,
  TouchableOpacity,
  Alert,
  Platform,
} from 'react-native';
import { useFocusEffect } from 'expo-router';
import { supabase } from '../../src/services/supabase';

export default function EscalaScreen() {
  const [escalas, setEscalas] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  useFocusEffect(
    useCallback(() => {
      fetchEscalas();
    }, [])
  );

  async function fetchEscalas() {
    setLoading(true);
    const { data, error } = await supabase
      .from('escala')
      .select('*')
      .order('data', { ascending: true });

    if (error) {
      console.error('Erro ao carregar escalas:', error.message);
    } else {
      setEscalas(data || []);
    }
    setLoading(false);
    setRefreshing(false);
  }

  function onRefresh() {
    setRefreshing(true);
    fetchEscalas();
  }

  async function executarExclusao(id: string) {
    setDeletingId(id);

    const { error } = await supabase
      .from('escala')
      .delete()
      .eq('id', id);

    setDeletingId(null);

    if (error) {
      console.error('Erro ao excluir escala:', error.message);
      if (Platform.OS === 'web') {
        window.alert(`Erro ao excluir: ${error.message}`);
      } else {
        Alert.alert('Erro', `Não foi possível excluir: ${error.message}`);
      }
      return;
    }

    // Remove o item da lista na tela imediatamente
    setEscalas((prev) => prev.filter((item) => item.id !== id));
  }

  function confirmarExclusao(item: any) {
    const mensagem = `Deseja realmente excluir a escala "${item.funcao}" (${item.data})?`;

    if (Platform.OS === 'web') {
      if (window.confirm(mensagem)) {
        executarExclusao(item.id);
      }
    } else {
      Alert.alert(
        'Confirmar exclusão',
        mensagem,
        [
          { text: 'Cancelar', style: 'cancel' },
          {
            text: 'Excluir',
            style: 'destructive',
            onPress: () => executarExclusao(item.id),
          },
        ]
      );
    }
  }

  if (loading && !refreshing) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#2563EB" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Escalas de Trabalho</Text>

      <FlatList
        data={escalas}
        keyExtractor={(item) => String(item.id)}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor="#FFF" />
        }
        ListEmptyComponent={
          <Text style={styles.emptyText}>Nenhuma escala cadastrada para o período.</Text>
        }
        renderItem={({ item }) => {
          const isDeleting = deletingId === item.id;

          return (
            <View style={styles.card}>
              <View style={styles.cardHeader}>
                <Text style={styles.funcao}>{item.funcao}</Text>

                <TouchableOpacity
                  style={styles.deleteButton}
                  onPress={() => confirmarExclusao(item)}
                  disabled={isDeleting}
                >
                  {isDeleting ? (
                    <ActivityIndicator size="small" color="#FCA5A5" />
                  ) : (
                    <Text style={styles.deleteButtonText}>Excluir</Text>
                  )}
                </TouchableOpacity>
              </View>

              <Text style={styles.data}>📅 Data: {item.data}</Text>
              {item.observacoes && (
                <Text style={styles.obs}>📌 Obs: {item.observacoes}</Text>
              )}
            </View>
          );
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#121824',
    padding: 20,
  },
  center: {
    flex: 1,
    backgroundColor: '#121824',
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#FFF',
    marginBottom: 15,
  },
  emptyText: {
    color: '#888',
    textAlign: 'center',
    marginTop: 20,
  },
  card: {
    backgroundColor: '#1E2638',
    padding: 15,
    borderRadius: 8,
    marginBottom: 12,
    borderLeftWidth: 4,
    borderLeftColor: '#2563EB',
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 10,
    marginBottom: 5,
  },
  funcao: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: 'bold',
    flex: 1,
  },
  deleteButton: {
    backgroundColor: 'rgba(239, 68, 68, 0.15)',
    borderWidth: 1,
    borderColor: '#EF4444',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 6,
  },
  deleteButtonText: {
    color: '#FCA5A5',
    fontSize: 12,
    fontWeight: 'bold',
  },
  data: {
    color: '#AAA',
    fontSize: 14,
    marginBottom: 4,
  },
  obs: {
    color: '#888',
    fontSize: 13,
  },
});
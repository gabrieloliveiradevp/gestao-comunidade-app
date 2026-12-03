import React, { useEffect, useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  FlatList,
  ActivityIndicator,
  RefreshControl,
  TouchableOpacity,
  Alert,
  Platform,
} from 'react-native';
import { supabase } from '../../src/services/supabase';
import { Evento } from '../../src/types';

export default function EventosScreen() {
  const [eventos, setEventos] = useState<Evento[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  useEffect(() => {
    carregarEventos();
  }, []);

  async function carregarEventos() {
    try {
      setLoading(true);
      const { data, error } = await supabase
        .from('eventos')
        .select('*')
        .order('data_inicio', { ascending: true });

      if (error) throw error;
      if (data) setEventos(data);
    } catch (error) {
      console.log('Erro ao carregar eventos:', error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }

  async function executarExclusao(id: string) {
    setDeletingId(id);

    try {
      const { error } = await supabase
        .from('eventos')
        .delete()
        .eq('id', id);

      if (error) throw error;

      setEventos((prev) => prev.filter((item) => item.id !== id));
    } catch (error: any) {
      console.log('Erro ao excluir evento:', error);
      const mensagemErro = error?.message || 'Não foi possível excluir o evento.';

      if (Platform.OS === 'web') {
        window.alert(`Erro ao excluir: ${mensagemErro}`);
      } else {
        Alert.alert('Erro', mensagemErro);
      }
    } finally {
      setDeletingId(null);
    }
  }

  function confirmarExclusao(item: Evento) {
    const dataFormatada = new Date(item.data_inicio).toLocaleDateString('pt-BR');
    const mensagem = `Deseja realmente excluir o evento "${item.titulo}" (${dataFormatada})?`;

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

  return (
    <View style={styles.container}>
      {loading && !refreshing ? (
        <ActivityIndicator size="large" color="#6366f1" style={{ marginTop: 40 }} />
      ) : (
        <FlatList
          data={eventos}
          keyExtractor={(item) => String(item.id)}
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={() => {
                setRefreshing(true);
                carregarEventos();
              }}
              tintColor="#6366f1"
            />
          }
          ListEmptyComponent={
            <Text style={styles.emptyText}>Nenhum evento agendado no momento.</Text>
          }
          renderItem={({ item }) => {
            const isDeleting = deletingId === item.id;

            return (
              <View style={styles.card}>
                <View style={styles.header}>
                  <Text style={styles.title}>{item.titulo}</Text>

                  <View style={styles.headerRight}>
                    <Text style={styles.date}>
                      📅 {new Date(item.data_inicio).toLocaleDateString('pt-BR')}
                    </Text>

                    <TouchableOpacity
                      style={styles.deleteButton}
                      onPress={() => confirmarExclusao(item)}
                      disabled={isDeleting}
                    >
                      {isDeleting ? (
                        <ActivityIndicator size="small" color="#fca5a5" />
                      ) : (
                        <Text style={styles.deleteButtonText}>Excluir</Text>
                      )}
                    </TouchableOpacity>
                  </View>
                </View>

                {item.descricao && (
                  <Text style={styles.descricao}>{item.descricao}</Text>
                )}

                {item.local && (
                  <Text style={styles.local}>📍 {item.local}</Text>
                )}
              </View>
            );
          }}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0f172a',
    padding: 16,
  },
  card: {
    backgroundColor: '#1e293b',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#334155',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  headerRight: {
    alignItems: 'flex-end',
    gap: 6,
  },
  title: {
    color: '#f8fafc',
    fontSize: 18,
    fontWeight: 'bold',
    flex: 1,
    marginRight: 8,
  },
  date: {
    color: '#38bdf8',
    fontSize: 12,
    fontWeight: '600',
  },
  deleteButton: {
    backgroundColor: 'rgba(239, 68, 68, 0.15)',
    borderWidth: 1,
    borderColor: '#ef4444',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 6,
  },
  deleteButtonText: {
    color: '#fca5a5',
    fontSize: 12,
    fontWeight: 'bold',
  },
  descricao: {
    color: '#94a3b8',
    fontSize: 14,
    marginBottom: 8,
    lineHeight: 20,
  },
  local: {
    color: '#cbd5e1',
    fontSize: 13,
    fontWeight: '500',
  },
  emptyText: {
    color: '#64748b',
    textAlign: 'center',
    marginTop: 40,
  },
});
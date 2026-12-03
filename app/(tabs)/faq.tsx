import React, { useEffect, useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  FlatList,
  TouchableOpacity,
  ActivityIndicator,
  RefreshControl,
  LayoutAnimation,
  Platform,
  UIManager,
  Alert,
} from 'react-native';
import { supabase } from '../../src/services/supabase';
import { FAQ } from '../../src/types';

// Habilita animações suaves de layout no Android
if (
  Platform.OS === 'android' &&
  UIManager.setLayoutAnimationEnabledExperimental
) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

export default function FAQScreen() {
  const [faqs, setFaqs] = useState<FAQ[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  useEffect(() => {
    carregarFAQs();
  }, []);

  async function carregarFAQs() {
    try {
      setLoading(true);
      const { data, error } = await supabase
        .from('faq')
        .select('*');

      if (error) throw error;
      if (data) setFaqs(data);
    } catch (error) {
      console.log('Erro ao carregar FAQ:', error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }

  function toggleExpand(id: string) {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setExpandedId(expandedId === id ? null : id);
  }

  async function executarExclusao(id: string) {
    setDeletingId(id);

    try {
      const { error } = await supabase
        .from('faq')
        .delete()
        .eq('id', id);

      if (error) throw error;

      if (expandedId === id) {
        setExpandedId(null);
      }

      setFaqs((prev) => prev.filter((item) => item.id !== id));
    } catch (error: any) {
      console.log('Erro ao excluir FAQ:', error);
      const mensagemErro = error?.message || 'Não foi possível excluir a dúvida.';

      if (Platform.OS === 'web') {
        window.alert(`Erro ao excluir: ${mensagemErro}`);
      } else {
        Alert.alert('Erro', mensagemErro);
      }
    } finally {
      setDeletingId(null);
    }
  }

  function confirmarExclusao(item: FAQ) {
    const mensagem = `Deseja realmente excluir a pergunta "${item.pergunta}"?`;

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
          data={faqs}
          keyExtractor={(item) => String(item.id)}
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={() => {
                setRefreshing(true);
                carregarFAQs();
              }}
              tintColor="#6366f1"
            />
          }
          ListEmptyComponent={
            <Text style={styles.emptyText}>Nenhuma dúvida cadastrada no momento.</Text>
          }
          renderItem={({ item }) => {
            const isExpanded = expandedId === item.id;
            const isDeleting = deletingId === item.id;

            return (
              <View style={styles.card}>
                <View style={styles.header}>
                  <TouchableOpacity
                    style={styles.perguntaButton}
                    onPress={() => toggleExpand(item.id)}
                    activeOpacity={0.7}
                  >
                    <Text style={styles.pergunta}>{item.pergunta}</Text>
                    <Text style={styles.icon}>{isExpanded ? '➖' : '➕'}</Text>
                  </TouchableOpacity>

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

                {isExpanded && (
                  <View style={styles.body}>
                    <Text style={styles.resposta}>{item.resposta}</Text>
                  </View>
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
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#334155',
    overflow: 'hidden',
  },
  header: {
    padding: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 10,
  },
  perguntaButton: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 8,
  },
  pergunta: {
    color: '#f8fafc',
    fontSize: 16,
    fontWeight: '600',
    flex: 1,
  },
  icon: {
    fontSize: 14,
  },
  deleteButton: {
    backgroundColor: 'rgba(239, 68, 68, 0.15)',
    borderWidth: 1,
    borderColor: '#ef4444',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 6,
  },
  deleteButtonText: {
    color: '#fca5a5',
    fontSize: 12,
    fontWeight: 'bold',
  },
  body: {
    paddingHorizontal: 16,
    paddingBottom: 16,
    paddingTop: 4,
    borderTopWidth: 1,
    borderTopColor: '#334155',
  },
  resposta: {
    color: '#94a3b8',
    fontSize: 14,
    lineHeight: 22,
  },
  emptyText: {
    color: '#64748b',
    textAlign: 'center',
    marginTop: 40,
  },
});
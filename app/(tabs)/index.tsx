import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
  RefreshControl,
  Image, // Import do Image adicionado
} from 'react-native';
import { useFocusEffect, useRouter } from 'expo-router';
import { supabase } from '../../src/services/supabase';

export default function HomeScreen() {
  const router = useRouter();

  const [avisos, setAvisos] = useState<any[]>([]);
  const [escalas, setEscalas] = useState<any[]>([]);
  const [eventos, setEventos] = useState<any[]>([]);
  const [faqs, setFaqs] = useState<any[]>([]);

  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  useFocusEffect(
    useCallback(() => {
      fetchDashboardData();
    }, [])
  );

  async function fetchDashboardData() {
    setLoading(true);
    try {
      const [avisosRes, escalasRes, eventosRes, faqRes] = await Promise.all([
        supabase.from('avisos').select('*').limit(2),
        supabase.from('escala').select('*').order('data', { ascending: true }).limit(2),
        supabase.from('eventos').select('*').order('data_inicio', { ascending: true }).limit(2),
        supabase.from('faq').select('*').limit(2),
      ]);

      setAvisos(avisosRes.data || []);
      setEscalas(escalasRes.data || []);
      setEventos(eventosRes.data || []);
      setFaqs(faqRes.data || []);
    } catch (error) {
      console.error('Erro ao buscar dados do dashboard:', error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }

  function onRefresh() {
    setRefreshing(true);
    fetchDashboardData();
  }

  if (loading && !refreshing) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#2563EB" />
      </View>
    );
  }

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor="#FFF" />
      }
    >
      {/* 🔴 cabeçaho alternativo: Cabeçalho Customizado com a Logo Centralizada */}
      {/* <View style={styles.headerBar}>
        <Image
          source={require('../../assets/images/logo.png')}
          style={styles.logoImage}
          resizeMode="contain"
        />
      </View> */}

      <Text style={styles.mainTitle}>Painel Principal</Text>

      {/* Menu de Atalhos Rápidos */}
      <View style={styles.shortcutGrid}>
        <TouchableOpacity style={styles.shortcutCard} onPress={() => router.push('/(tabs)/escala')}>
          <Text style={styles.shortcutIcon}>📅</Text>
          <Text style={styles.shortcutText}>Escalas</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.shortcutCard} onPress={() => router.push('/(tabs)/eventos')}>
          <Text style={styles.shortcutIcon}>🎉</Text>
          <Text style={styles.shortcutText}>Eventos</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.shortcutCard} onPress={() => router.push('/(tabs)/faq')}>
          <Text style={styles.shortcutIcon}>❓</Text>
          <Text style={styles.shortcutText}>FAQ</Text>
        </TouchableOpacity>
      </View>

      {/* Seção 1: Avisos Recentes */}
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>📢 Avisos Recentes</Text>
      </View>
      {avisos.length === 0 ? (
        <Text style={styles.emptyText}>Nenhum aviso no momento.</Text>
      ) : (
        avisos.map((aviso) => (
          <View key={aviso.id} style={styles.card}>
            <View style={styles.badge}>
              <Text style={styles.badgeText}>{aviso.prioridade?.toUpperCase() || 'INFO'}</Text>
            </View>
            <Text style={styles.cardTitle}>{aviso.titulo}</Text>
            <Text style={styles.cardContent}>{aviso.conteudo}</Text>
          </View>
        ))
      )}

      {/* Seção 2: Próximas Escalas */}
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>📅 Próximas Escalas</Text>
        <TouchableOpacity onPress={() => router.push('/(tabs)/escala')}>
          <Text style={styles.seeMore}>Ver todas</Text>
        </TouchableOpacity>
      </View>
      {escalas.length === 0 ? (
        <Text style={styles.emptyText}>Nenhuma escala agendada.</Text>
      ) : (
        escalas.map((escala) => (
          <View key={escala.id} style={[styles.card, styles.cardBlue]}>
            <Text style={styles.cardTitle}>{escala.funcao}</Text>
            <Text style={styles.cardSub}>Data: {escala.data}</Text>
            {escala.observacoes && <Text style={styles.cardContent}>Obs: {escala.observacoes}</Text>}
          </View>
        ))
      )}

      {/* Seção 3: Próximos Eventos */}
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>🎉 Próximos Eventos</Text>
        <TouchableOpacity onPress={() => router.push('/(tabs)/eventos')}>
          <Text style={styles.seeMore}>Ver todos</Text>
        </TouchableOpacity>
      </View>
      {eventos.length === 0 ? (
        <Text style={styles.emptyText}>Nenhum evento agendado.</Text>
      ) : (
        eventos.map((evento) => (
          <View key={evento.id} style={[styles.card, styles.cardPurple]}>
            <Text style={styles.cardTitle}>{evento.titulo}</Text>
            <Text style={styles.cardSub}>📍 {evento.local} | 🗓️ {evento.data_inicio}</Text>
            {evento.descricao && <Text style={styles.cardContent}>{evento.descricao}</Text>}
          </View>
        ))
      )}

      {/* Seção 4: Perguntas Frequentes (FAQ) */}
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>❓ Perguntas Frequentes</Text>
        <TouchableOpacity onPress={() => router.push('/(tabs)/faq')}>
          <Text style={styles.seeMore}>Ver todas</Text>
        </TouchableOpacity>
      </View>
      {faqs.length === 0 ? (
        <Text style={styles.emptyText}>Nenhuma dúvida cadastrada.</Text>
      ) : (
        faqs.map((faq) => (
          <View key={faq.id} style={styles.card}>
            <Text style={styles.cardTitle}>Q: {faq.pergunta}</Text>
            <Text style={styles.cardContent}>R: {faq.resposta}</Text>
          </View>
        ))
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#121824',
  },
  content: {
    padding: 20,
  },
  loadingContainer: {
    flex: 1,
    backgroundColor: '#121824',
    justifyContent: 'center',
    alignItems: 'center',
  },
  // 🔴 PASSO 2: Estilos da barra do cabeçalho e imagem da logo
  headerBar: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#2A344D',
    marginBottom: 20,
  },
  logoImage: {
    width: 45,
    height: 45,
  },
  mainTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFF',
    marginBottom: 20,
  },
  shortcutGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 25,
  },
  shortcutCard: {
    flex: 1,
    backgroundColor: '#1E2638',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginHorizontal: 4,
    borderWidth: 1,
    borderColor: '#2A344D',
  },
  shortcutIcon: {
    fontSize: 22,
    marginBottom: 5,
  },
  shortcutText: {
    color: '#FFF',
    fontSize: 12,
    fontWeight: 'bold',
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 15,
    marginBottom: 10,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFF',
  },
  seeMore: {
    color: '#2563EB',
    fontSize: 13,
    fontWeight: 'bold',
  },
  emptyText: {
    color: '#6B7280',
    fontSize: 13,
    marginBottom: 15,
  },
  card: {
    backgroundColor: '#1E2638',
    padding: 15,
    borderRadius: 8,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#2A344D',
  },
  cardBlue: {
    borderLeftWidth: 4,
    borderLeftColor: '#2563EB',
  },
  cardPurple: {
    borderLeftWidth: 4,
    borderLeftColor: '#8B5CF6',
  },
  badge: {
    alignSelf: 'flex-start',
    backgroundColor: '#EF4444',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
    marginBottom: 6,
  },
  badgeText: {
    color: '#FFF',
    fontSize: 10,
    fontWeight: 'bold',
  },
  cardTitle: {
    color: '#FFF',
    fontSize: 15,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  cardSub: {
    color: '#9CA3AF',
    fontSize: 13,
    marginBottom: 4,
  },
  cardContent: {
    color: '#D1D5DB',
    fontSize: 13,
  },
});
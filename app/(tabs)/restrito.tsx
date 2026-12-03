import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ScrollView,
  ActivityIndicator,
} from 'react-native';
import { supabase } from '../../src/services/supabase';
import { useRouter } from 'expo-router';

type FormType = 'escala' | 'avisos' | 'eventos' | 'faq';

export default function RestritoScreen() {
  const router = useRouter();
  const [user, setUser] = useState<any>(null);
  const [checkingAuth, setCheckingAuth] = useState(true);
  const [activeTab, setActiveTab] = useState<FormType>('escala');
  const [loading, setLoading] = useState(false);

  // Campos - Escala
  const [funcao, setFuncao] = useState('');
  const [dataEscala, setDataEscala] = useState('');
  const [obsEscala, setObsEscala] = useState('');

  // Campos - Avisos
  const [tituloAviso, setTituloAviso] = useState('');
  const [conteudoAviso, setConteudoAviso] = useState('');
  const [prioridadeAviso, setPrioridadeAviso] = useState('alta');

  // Campos - Eventos
  const [tituloEvento, setTituloEvento] = useState('');
  const [descricaoEvento, setDescricaoEvento] = useState('');
  const [localEvento, setLocalEvento] = useState('');
  const [dataEvento, setDataEvento] = useState('');

  // Campos - FAQ
  const [perguntaFaq, setPerguntaFaq] = useState('');
  const [respostaFaq, setRespostaFaq] = useState('');

  useEffect(() => {
    async function checkUser() {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) {
        router.replace('/(auth)/login');
      } else {
        setUser(session.user);
      }
      setCheckingAuth(false);
    }

    checkUser();

    const { data: authListener } = supabase.auth.onAuthStateChange((_event, session) => {
      if (!session) {
        router.replace('/(auth)/login');
      } else {
        setUser(session.user);
      }
    });

    return () => {
      authListener.subscription.unsubscribe();
    };
  }, []);

  async function handleLogout() {
    await supabase.auth.signOut();
    router.replace('/(auth)/login');
  }

  function formatarData(dataStr: string) {
    let dataFormatada = dataStr.trim();
    if (dataFormatada.includes('/') || (dataFormatada.includes('-') && dataFormatada.split('-')[0].length === 2)) {
      const partes = dataFormatada.replace(/\//g, '-').split('-');
      if (partes.length === 3) {
        dataFormatada = `${partes[2]}-${partes[1]}-${partes[0]}`;
      }
    }
    return dataFormatada;
  }

  async function handleCadastrar() {
    setLoading(true);
    try {
      if (activeTab === 'escala') {
        if (!funcao || !dataEscala) {
          Alert.alert('Atenção', 'Preencha a função e a data.');
          setLoading(false);
          return;
        }
        const { error } = await supabase.from('escala').insert([
          { funcao, data: formatarData(dataEscala), observacoes: obsEscala },
        ]);
        if (error) throw error;
        setFuncao(''); setDataEscala(''); setObsEscala('');

      } else if (activeTab === 'avisos') {
        if (!tituloAviso || !conteudoAviso) {
          Alert.alert('Atenção', 'Preencha o título e o conteúdo.');
          setLoading(false);
          return;
        }
        const { error } = await supabase.from('avisos').insert([
          { titulo: tituloAviso, conteudo: conteudoAviso, prioridade: prioridadeAviso },
        ]);
        if (error) throw error;
        setTituloAviso(''); setConteudoAviso('');

      } else if (activeTab === 'eventos') {
        if (!tituloEvento || !dataEvento) {
          Alert.alert('Atenção', 'Preencha o título e a data.');
          setLoading(false);
          return;
        }
        const { error } = await supabase.from('eventos').insert([
          {
            titulo: tituloEvento,
            descricao: descricaoEvento,
            local: localEvento,
            data_inicio: formatarData(dataEvento),
          },
        ]);
        if (error) throw error;
        setTituloEvento(''); setDescricaoEvento(''); setLocalEvento(''); setDataEvento('');

      } else if (activeTab === 'faq') {
        if (!perguntaFaq || !respostaFaq) {
          Alert.alert('Atenção', 'Preencha a pergunta e a resposta.');
          setLoading(false);
          return;
        }
        const { error } = await supabase.from('faq').insert([
          { pergunta: perguntaFaq, resposta: respostaFaq },
        ]);
        if (error) throw error;
        setPerguntaFaq(''); setRespostaFaq('');
      }

      Alert.alert('Sucesso', 'Registro cadastrado com sucesso!');
    } catch (err: any) {
      console.error('Erro ao cadastrar:', err);
      Alert.alert('Erro', err.message || 'Falha ao salvar no banco.');
    } finally {
      setLoading(false);
    }
  }

  if (checkingAuth) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#2563EB" />
      </View>
    );
  }

  if (!user) return null;

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.header}>
        <Text style={styles.userText}>Conectado: {user.email}</Text>
        <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
          <Text style={styles.logoutText}>Sair</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.title}>Área de Cadastro</Text>

      {/* Seletor de Formulários */}
      <View style={styles.tabSelector}>
        {(['escala', 'avisos', 'eventos', 'faq'] as FormType[]).map((tab) => (
          <TouchableOpacity
            key={tab}
            style={[styles.tabButton, activeTab === tab && styles.tabButtonActive]}
            onPress={() => setActiveTab(tab)}
          >
            <Text style={[styles.tabText, activeTab === tab && styles.tabTextActive]}>
              {tab.toUpperCase()}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Formulario - ESCALA */}
      {activeTab === 'escala' && (
        <View>
          <Text style={styles.label}>Mestre</Text>
          <TextInput
            style={styles.input}
            placeholder="Ex: Gabriel Oliveira - Adj Najuã"
            placeholderTextColor="#888"
            value={funcao}
            onChangeText={setFuncao}
          />
          <Text style={styles.label}>Data (DD/MM/AAAA ou AAAA-MM-DD)</Text>
          <TextInput
            style={styles.input}
            placeholder="Ex: 20/08/2026"
            placeholderTextColor="#888"
            value={dataEscala}
            onChangeText={setDataEscala}
          />
          <Text style={styles.label}>Observações</Text>
          <TextInput
            style={[styles.input, styles.textArea]}
            placeholder="Observações"
            placeholderTextColor="#888"
            multiline
            value={obsEscala}
            onChangeText={setObsEscala}
          />
        </View>
      )}

      {/* Formulario - AVISOS */}
      {activeTab === 'avisos' && (
        <View>
          <Text style={styles.label}>Título do Aviso</Text>
          <TextInput
            style={styles.input}
            placeholder="Ex: Reunião Geral"
            placeholderTextColor="#888"
            value={tituloAviso}
            onChangeText={setTituloAviso}
          />
          <Text style={styles.label}>Conteúdo</Text>
          <TextInput
            style={[styles.input, styles.textArea]}
            placeholder="Mensagem do aviso..."
            placeholderTextColor="#888"
            multiline
            value={conteudoAviso}
            onChangeText={setConteudoAviso}
          />
          <Text style={styles.label}>Prioridade (alta, media, baixa)</Text>
          <TextInput
            style={styles.input}
            placeholder="alta"
            placeholderTextColor="#888"
            value={prioridadeAviso}
            onChangeText={setPrioridadeAviso}
          />
        </View>
      )}

      {/* Formulario - EVENTOS */}
      {activeTab === 'eventos' && (
        <View>
          <Text style={styles.label}>Trabalho ou Reunião</Text>
          <TextInput
            style={styles.input}
            placeholder="Ex: Retiro de angical"
            placeholderTextColor="#888"
            value={tituloEvento}
            onChangeText={setTituloEvento}
          />
          <Text style={styles.label}>Descrição</Text>
          <TextInput
            style={[styles.input, styles.textArea]}
            placeholder="Detalhes do trabalho..."
            placeholderTextColor="#888"
            multiline
            value={descricaoEvento}
            onChangeText={setDescricaoEvento}
          />
          <Text style={styles.label}>Local</Text>
          <TextInput
            style={styles.input}
            placeholder="Ex: Templo"
            placeholderTextColor="#888"
            value={localEvento}
            onChangeText={setLocalEvento}
          />
          <Text style={styles.label}>Data do Evento</Text>
          <TextInput
            style={styles.input}
            placeholder="Ex: 25/08/2026"
            placeholderTextColor="#888"
            value={dataEvento}
            onChangeText={setDataEvento}
          />
        </View>
      )}

      {/* Formulario - FAQ */}
      {activeTab === 'faq' && (
        <View>
          <Text style={styles.label}>Pergunta</Text>
          <TextInput
            style={styles.input}
            placeholder="Ex: Como atualizar minha emissão?"
            placeholderTextColor="#888"
            value={perguntaFaq}
            onChangeText={setPerguntaFaq}
          />
          <Text style={styles.label}>Resposta</Text>
          <TextInput
            style={[styles.input, styles.textArea]}
            placeholder="Resposta detalhada..."
            placeholderTextColor="#888"
            multiline
            value={respostaFaq}
            onChangeText={setRespostaFaq}
          />
        </View>
      )}

      <TouchableOpacity
        style={styles.button}
        onPress={handleCadastrar}
        disabled={loading}
      >
        <Text style={styles.buttonText}>
          {loading ? 'Cadastrando...' : `Salvar em ${activeTab.toUpperCase()}`}
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: '#121824',
    flexGrow: 1,
  },
  loadingContainer: {
    flex: 1,
    backgroundColor: '#121824',
    justifyContent: 'center',
    alignItems: 'center',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
    paddingBottom: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#2A344D',
  },
  userText: {
    color: '#AAA',
    fontSize: 12,
  },
  logoutButton: {
    paddingVertical: 4,
    paddingHorizontal: 8,
    borderRadius: 4,
  },
  logoutText: {
    color: '#EF4444',
    fontWeight: 'bold',
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#FFF',
    marginBottom: 15,
  },
  tabSelector: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
    backgroundColor: '#1E2638',
    borderRadius: 8,
    padding: 4,
  },
  tabButton: {
    flex: 1,
    paddingVertical: 8,
    alignItems: 'center',
    borderRadius: 6,
  },
  tabButtonActive: {
    backgroundColor: '#2563EB',
  },
  tabText: {
    color: '#888',
    fontSize: 11,
    fontWeight: 'bold',
  },
  tabTextActive: {
    color: '#FFF',
  },
  label: {
    color: '#AAA',
    marginBottom: 5,
    fontSize: 14,
  },
  input: {
    backgroundColor: '#1E2638',
    color: '#FFF',
    padding: 12,
    borderRadius: 8,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#2A344D',
  },
  textArea: {
    height: 80,
    textAlignVertical: 'top',
  },
  button: {
    backgroundColor: '#2563EB',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 10,
  },
  buttonText: {
    color: '#FFF',
    fontWeight: 'bold',
    fontSize: 16,
  },
});
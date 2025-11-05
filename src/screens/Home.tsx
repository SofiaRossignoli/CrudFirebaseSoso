import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  onSnapshot,
  query,
  updateDoc,
  where,
} from 'firebase/firestore';
import React, { useState, useEffect } from 'react';
import {
  Text,
  View,
  TextInput,
  Pressable,
  FlatList,
  Image,
  StyleSheet,
} from 'react-native';
import { db, auth } from '../../firebaseConfig';
import { signOut } from 'firebase/auth';

export default function Home({ usuario }) {
  const [livro, setLivro] = useState<any[]>([]);
  const [novoTitulo, setNovoTitulo] = useState('');
  const [novoAutor, setNovoAutor] = useState('');

  const [editandoId, setEditandoId] = useState<string | null>(null);
  const [editTitulo, setEditTitulo] = useState('');
  const [editAutor, setEditAutor] = useState('');

  // Leitura em tempo real
  useEffect(() => {
    const user = auth.currentUser;
    if (!user) return;

    const q = query(collection(db, 'livros'), where('uid', '==', user.uid));

    const consulta = onSnapshot(q, (snapshot) => {
      const lista: any[] = [];
      snapshot.forEach((doc) => {
        lista.push({ id: doc.id, ...doc.data() });
      });
      setLivro(lista);
    });

    return () => consulta();
  }, []);

  // Adicionar livro
  const adicionarLivro = async () => {
    if (novoTitulo.trim() === '' || novoAutor.trim() === '') return;
    try {
      await addDoc(collection(db, 'livros'), {
        titulo: novoTitulo,
        autor: novoAutor,
        uid: usuario.uid,
      });
      setNovoTitulo('');
      setNovoAutor('');
    } catch (error) {
      console.log('Erro:', error);
    }
  };

  // Atualizar livro
  const atualizarLivro = async (id: string, titulo: string, autor: string) => {
    const docRef = doc(db, 'livros', id);
    try {
      await updateDoc(docRef, {
        titulo: titulo,
        autor: autor,
      });
      setEditandoId(null);
    } catch (error) {
      console.log('Erro ao atualizar livro:', error);
    }
  };

  // Deletar livro
  const deletarLivro = async (id: string) => {
    const docRef = doc(db, 'livros', id);
    await deleteDoc(docRef);
  };

  // Iniciar edição
  const iniciarEdicao = (item: any) => {
    setEditandoId(item.id);
    setEditTitulo(item.titulo);
    setEditAutor(item.autor);
  };

  return (
    <View style={{ flex: 1, padding: 20, backgroundColor: '#144d40' }}>
      <Text
        style={{
          alignSelf: 'center',
          fontSize: 30,
          fontWeight: 'bold',
          marginBottom: 20,
          color: 'white',
        }}
      >
        Sua Biblioteca
      </Text>

      <Image
        style={{ alignSelf: 'center', width: 200, height: 200 }}
        source={require('../../assets/link.png')}
      />

      <TextInput
        placeholder="Digite o Título..."
        placeholderTextColor="white"
        value={novoTitulo}
        onChangeText={setNovoTitulo}
        style={styles.input}
      />
      <TextInput
        placeholder="Digite o Autor..."
        placeholderTextColor="white"
        value={novoAutor}
        onChangeText={setNovoAutor}
        style={styles.input}
      />

      <Pressable style={styles.addButton} onPress={adicionarLivro}>
        <Text style={styles.buttonText}>Adicionar Livro</Text>
      </Pressable>

      <FlatList
        data={livro}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            {editandoId === item.id ? (
              <>
                <TextInput
                  value={editTitulo}
                  onChangeText={setEditTitulo}
                  style={styles.editInput}
                  placeholder="Editar Título"
                  placeholderTextColor="white"
                />
                <TextInput
                  value={editAutor}
                  onChangeText={setEditAutor}
                  style={styles.editInput}
                  placeholder="Editar Autor"
                  placeholderTextColor="white"
                />
              </>
            ) : (
              <>
                <View style={{ flexDirection: 'row' }}>
                  <Text style={[styles.label, styles.bold]}>Título: </Text>
                  <Text style={styles.label}>{item.titulo}</Text>
                </View>
                <View style={{ flexDirection: 'row' }}>
                  <Text style={[styles.label, styles.bold]}>Autor: </Text>
                  <Text style={styles.label}>{item.autor}</Text>
                </View>
              </>
            )}

            <View style={{ flexDirection: 'row', marginTop: 10 }}>
              {editandoId === item.id ? (
                <Pressable
                  onPress={() =>
                    atualizarLivro(item.id, editTitulo, editAutor)
                  }
                >
                  <Image
                    style={styles.icon}
                    source={require('../../assets/salvar.png')}
                  />
                </Pressable>
              ) : (
                <Pressable onPress={() => iniciarEdicao(item)}>
                  <Image
                    style={styles.icon}
                    source={require('../../assets/botao-editar.png')}
                  />
                </Pressable>
              )}

              <Pressable onPress={() => deletarLivro(item.id)}>
                <Image
                  style={styles.icon}
                  source={require('../../assets/remover-arquivo.png')}
                />
              </Pressable>
            </View>
          </View>
        )}
      />

      <Pressable style={styles.logoutButton} onPress={() => signOut(auth)}>
        <Text style={styles.buttonText}>SAIR</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  input: {
    borderWidth: 1,
    borderColor: 'gold',
    color: 'white',
    padding: 5,
    marginBottom: 10,
    borderRadius: 5,
  },
  addButton: {
    width: 200,
    borderRadius: 10,
    padding: 4,
    marginBottom: 30,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'lightgreen',
  },
  logoutButton: {
    width: 100,
    borderRadius: 10,
    padding: 4,
    marginBottom: 30,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'lightgreen',
  },
  buttonText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: 'black',
  },
  card: {
    backgroundColor: '#1c6e5c',
    padding: 10,
    borderRadius: 8,
    marginBottom: 10,
  },
  label: {
    color: 'white',
    marginBottom: 4,
  },
  bold: {
    fontWeight: 'bold',
  },
  icon: {
    width: 30,
    height: 30,
    marginRight: 10,
  },
  editInput: {
    borderWidth: 1,
    borderColor: 'white',
    color: 'white',
    padding: 5,
    marginBottom: 10,
    borderRadius: 5,
    backgroundColor: '#3c8f83',
  },
});

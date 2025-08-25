import { StatusBar } from 'expo-status-bar';
import { FlatList, StyleSheet, Text, View, Image } from 'react-native';

export default function App() {
  return (
    <View style={estilo.container}>
      <View>
        <Text style={estilo.titulo}>Santos Doutores</Text>
      </View>
  <FlatList
      data={santosDoutores}
      renderItem={({item})=>
        <View>
          <Text style={estilo.santo}>*{item.santo}</Text>
          <Text style={estilo.periodo}>Período: {item.periodo}</Text>
          <Image style={estilo.img} source={item.img}/>
        </View>
      }
      />
    
      <StatusBar style='auto' />
    </View>
  );
}

const estilo = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  titulo:{
    fontSize: 30,
  },
  paragraph: {
    margin: 24,
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  img: {
    width: 250,
    height: 300,
    resizeMode: 'cover',
    boderRadius: 10
  },
  periodo: {
    fontWeight: 'bold',
    marginBottom: 10
  },
  santo: {
    marginTop: 15,

  }
});

const santosDoutores = [
  {
    uid: 1,
    santo:'Santo Ambrósio',
    periodo:'340-397d.C',
    img: require('./assets/santoambrosio.jpg')
  },
  {
    uid: 2,
    santo: 'São Jerônimo',
    periodo: '347-420d.C',
    img: require('./assets/saojeronimo.jpg')
  },
  {
    uid: 3,
    santo: 'Santo Agostinho',
    periodo: '354-430d.C',
    img: require('./assets/santoagostinho.jpg')
  },
  {
    uid: 4,
    santo: 'São Gregório Magno',
    periodo: '540-604d.C',
    img: require('./assets/saogregorio.jpg')
  },
  {
    uid: 5,
    santo: "Santa Hildegarda de Bingen",
    periodo: '1098-1179d.C',
    img: require('./assets/santahildegarda.jpg')
  },
  {
    uid: 6,
    santo: 'São Tomás de Aquino',
    periodo: '1225-1274d.C',
    img: require('./assets/saotomas.jpg')
  },
  {
    uid: 7,
    santo: 'Santa Catarina de Sena',
    periodo: '1347-1380d.C',
    img: require('./assets/santacatarina.jpg')
  },
  {
    uid: 8,
    santo: 'Santa Teresa de Ávila',
    periodo: '1515-1582d.C',
    img: require('./assets/santateresa.jpg')
  }
];

import { StyleSheet, Text, View} from 'react-native'
import HomeScreen from './src/screen/HomeScreen'
import { SafeAreaView } from 'react-native-safe-area-context'


const App = () => {

  
  return (
    <SafeAreaView style={styles.container}>
      <HomeScreen/>
    </SafeAreaView>
  )
}

export default App

const styles = StyleSheet.create({
  container: {
    flex: 1,
    // backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center'
  }
})
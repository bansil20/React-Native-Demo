import { StyleSheet, Text, View, Image, Button, TouchableOpacity, Pressable, useColorScheme } from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context';

const App = () => {

  const theme = useColorScheme()
  console.log(theme);
  return (
    <SafeAreaView style={[styles.container, {backgroundColor: theme === 'dark' ? '#000' : '#fff'}]}>
      <Text style={{color: theme === 'dark' ? '#fff' : '#000' }}>hghgfhgffffffjfjgjvfdtvddvgfd</Text>
      
      {/* <Image
        style={{width:400,height:400}}
        source={{uri:'https://images.unsplash.com/photo-1616455164843-dc474e264ba6?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'}}
      /> */}
      {/* <Button title='Normal Button' ></Button>
      <TouchableOpacity style={{backgroundColor:'green',padding:10,marginTop:10}} onPress={()=>alert('Touchable Opacity Clicked')}>
        <Text>Touchable Opacity BTN</Text>
      </TouchableOpacity> */}
      {/* <Pressable style={{backgroundColor:'orange',padding:10,marginTop:10}} onPress={()=>alert('Pressable Clicked')}>
        <Text>Pressable BTN</Text>
      </Pressable> */}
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
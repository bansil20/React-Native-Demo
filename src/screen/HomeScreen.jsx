import { Pressable, StyleSheet, Text, View } from 'react-native'
import React, { useState } from 'react'
import AllItem from './AllItem'
import CreateScreen from './CreateScreen'


const HomeScreen = () => {

    const [view, setView] = useState(0)
    const [data, setData] = useState([
        {id: 0, name: "Wheat", stock: 20, unit: "kg"},
        {id: 1, name: "Rice", stock: 5, unit: "kg"},
        {id: 2, name: "Basmati Rice", stock: 0, unit: "kg"},
        {id: 3, name: "Bes", stock: 0, unit: "kg"},
        {id: 4, name: "Ras", stock: 0, unit: "kg"},
    ])
    

  return (
    <View style={styles.container}>
      <Text style={styles.title}>HomeScreen</Text>
      <View style={styles.buttonContainer}>

      
        <Pressable style={[styles.btn, view === 0 && {backgroundColor: "green"} ]} onPress={() => setView(0)}>
            <Text style={[styles.btntext, view === 0 && {color: "white"} ]}>All Item</Text>
        </Pressable>

        <Pressable style={[styles.btn, view === 1 && {backgroundColor: "green"} ]} onPress={() => setView(1)}>
            <Text style={[styles.btntext, view === 1 && {color: "white"} ]}>Low Stock</Text>
        </Pressable>

        <Pressable style={[styles.btn, view === 2 && {backgroundColor: "green"} ]} onPress={() => setView(2)}>
            <Text style={[styles.btntext, view === 2 && {color: "white"} ]}>Create</Text>
        </Pressable>
      </View>
        {view === 0 && <AllItem data={data}/>}
        {view === 1 && <AllItem data={data.filter((item) => item.stock < 20)}/>}
        {view === 2 && <CreateScreen data={data} setData={setData} />}
    </View>
  )
}

export default HomeScreen

const styles = StyleSheet.create({
    container: {
        width: '100%',
        height: '100%',
        padding: "4%",
        backgroundColor: '#fff',
    },

    title: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#333',
    },
    buttonContainer: {
        gap: 10,
        flexDirection: 'row',
        marginVertical: 10,
    },
    btn: {
        paddingVertical: 3.5,
        paddingHorizontal: 10,
        borderRadius: 50,
        borderWidth: 0.8,
        borderColor: 'green',
        
    },
    btntext: {
        color: 'green',
        fontSize: 12,
    },
})
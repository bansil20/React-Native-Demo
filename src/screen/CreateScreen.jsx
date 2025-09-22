/* eslint-disable react-native/no-inline-styles */
import { useState } from 'react'
import { Alert, FlatList, Pressable, StyleSheet, Text, TextInput, View } from 'react-native'

const CreateScreen = ({data,setData}) => {

  const [itemName, setItemName] = useState("")
  const [stockAmt, setstockAmt] = useState("")


  function addItemHander() {
    if(itemName && stockAmt){
      const newItem = {
        id: Math.random().toString(36).substr(2, 9), 
        name: itemName, 
        stock: stockAmt
      }
      setData([...data,newItem])
      setItemName("")
      setstockAmt("")
      Alert.alert("Item added successfully")
    } else {
      Alert.alert("Please enter both item name and stock amount")
    }
  }


  return (
    <View style={styles.container}>
      <TextInput 
      placeholder="Enter Item Name..." 
      style={styles.input}
      value={itemName}
      onChangeText={setItemName}
      />
      <TextInput 
      placeholder="Enter Stock Amount..." 
      style={styles.input}
      value={stockAmt}
      onChangeText={setstockAmt}
      />
      <Pressable style={styles.addBtn} onPress={()=> addItemHander()}>
        <Text style={styles.btnText}>Add Item in Stock</Text>
      </Pressable>


       <View style={{marginTop:10}}>
           
              <Text style={styles.headingText}> Add items in stock</Text>
           
            <FlatList
            data={data}
            keyExtractor={(item) => item.id}
            renderItem={({item}) => (
              <View style={[styles.itemContainer,{backgroundColor : item.stock < 20 ? "#FFCCCC" : "#D7F6BF"}]}>
                <Text style={styles.itemText}>{item.name}</Text>
                
                <View style={{flexDirection:"row",gap:20}}>
                  <Text style={styles.itemText}>{item.stock}</Text>
                  <Text style={styles.btnText}>Edit</Text>
                  <Text style={styles.btnText}>Delete</Text>
                </View>
              </View>
            )}
            contentContainerStyle={{gap:10}}
            />
            
          </View>
    </View>
  )
}

export default CreateScreen

const styles = StyleSheet.create({
  container:{
    paddingVertical: "4%",
    gap:10
  },
  input:{
   borderWidth: 1.2,
   borderColor:"#D7F6BF",
   paddingHorizontal: 15,
   paddingVertical: 10, 
  },
  addBtn:{  
    paddingVertical: 10,
    paddingHorizontal: 15,
    backgroundColor: "#CABFEEFF",
    borderRadius: 7,
    justifyContent: "center",
    alignItems: "center",
  },
  btnText:{
    fontSize: 16,
    fontWeight: "bold",
    color: "#333333"
  },
  headingContainer:{
    flexDirection:"row",
    justifyContent:"space-between",
    paddingHorizontal:15,
    paddingVertical:10,
    
  },
  headingText:{
    fontSize:16,
    fontWeight:"500",
    marginBottom:15
  },
  itemContainer:{
    flexDirection:"row",
    justifyContent:"space-between",
    paddingHorizontal:15,
    paddingVertical:10,
    borderRadius:7,
  },
  itemText:{
    fontSize:14,
    fontWeight:"400",
  },
})
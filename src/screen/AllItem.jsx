import { FlatList, StyleSheet, Text, View } from 'react-native'
import React from 'react'

const AllItem = ({data}) => {
  return (
    <View>
      <Text>AllItem</Text>
      <View style={styles.headingContainer}>
        <Text style={styles.paddingText}>Item</Text>
        <Text style={styles.paddingText}>Stock</Text>
      </View>

      <FlatList
        data={data}
        keyExtractor={(item) => item.id}
        renderItem={({item}) => (
            <View style={[styles.itemContainer, {backgroundColor: item.stock < 20 ? "#FFCCCC" : "#D7F6BF"}]} >
                <Text style={styles.itemText}>{item.name}</Text>
                <Text style={styles.itemText}>{item.stock} </Text>
            </View>
        )}
        contentContainerStyle={{gap: 10}}
        />
   
      
    </View>
  )
}

export default AllItem

const styles = StyleSheet.create({
    headingContainer:{
    flexDirection:"row",
    justifyContent:"space-between",
    paddingHorizontal:15,
    paddingVertical:10,
    
  },
  headingText:{
    fontSize:16,
    fontWeight:"500",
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
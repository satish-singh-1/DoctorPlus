 import {Image, Text, TouchableOpacity, View,} from "react-native";
 import stylesheet from "react-native-web/src/exports/StyleSheet";

 function DepartmentCard({
    name,
     image,
                         }) {
    // @ts-ignore
     return (
     <TouchableOpacity>
          <View style={styles.container}>
              <Image
                  style={styles.image}
                  source={image}
              />
              <View style={styles.textContener}>
        <TouchableOpacity   style={[styles.btn, ]} onPress={() => {}}>
            <Text style={styles.text}> {name}</Text>
        </TouchableOpacity>

             </View>

          </View>
     </TouchableOpacity>
    );
};
 const styles = stylesheet.create({
     container: {
          justifyContent: "center",
         alignItems: "center",
         backgroundColor: "#fff",
         borderRadius: 13,
         padding: 4,
         marginVertical: 10,
         marginHorizontal: 12,
         shadowColor: "#000",
         shadowOffset: { width: 0, height: 0 },
         shadowRadius: 10,
         shadowOpacity: 1,
         elevation: 3, // for Android
         width: 150,
         height: 150,
     },
     image: {
         width: 90,
         height: 90,
         borderRadius: 10,
         marginRight: 10,
         justifyContent: "center",
         alignItems: "center",
     },
     textContener :{

         fontWeight: "600",
         color: "#007AFF",
         marginTop :10,


     },
     text:{
         fontSize: 14,
         color: "#555",
         marginTop: 4,
        justifyContent: "center",
         alignItems: "center"


     },  btn: {
         paddingVertical: 2,
         paddingHorizontal: 3,
         borderRadius: 10,
         borderWidth: 1,
         borderColor: '#A7F7FA',
         shadowColor: '#A7F7FA',
         shadowOffset: { width: 0, height: 2 },
         shadowRadius: 5,
         elevation: 10,
         marginRight: 2,
         backgroundColor: "#A7F7FA",
         width:140,
         height:35,
         justifyContent: "center",
         alignItems: "center",

     },
 })

export default DepartmentCard;
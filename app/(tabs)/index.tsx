import React from "react";
import { View, Text, Image, StyleSheet, FlatList, ScrollView } from "react-native";
import Swiper from "react-native-swiper";
import DepartmentCard from "@/src/components/ui/DepartmentCard";

const hospitalFacilities = [
    {
        id: "1",
        name: "Emergency Care",
        image: { uri: "https://cdn-icons-png.flaticon.com/512/2746/2746128.png" },
    },
    {
        id: "2",
        name: "ICU Ward",
        image: { uri: "https://cdn-icons-png.flaticon.com/512/3190/3190628.png" },
    },
    {
        id: "3",
        name: "Pharmacy",
        image: { uri: "https://cdn-icons-png.flaticon.com/512/1027/1027789.png" },
    },
    {
        id: "4",
        name: "Laboratory",
        image: { uri: "https://cdn-icons-png.flaticon.com/512/2947/2947985.png" },
    },
    {
        id: "5",
        name: "Ambulance Service",
        image: { uri: "https://cdn-icons-png.flaticon.com/512/2966/2966483.png" },
    },
    {
        id: "6",
        name: "Operation Theatre",
        image: { uri: "https://cdn-icons-png.flaticon.com/512/4320/4320371.png" },
    },
    {
        id: "7",
        name: "Cafeteria",
        image: { uri: "https://cdn-icons-png.flaticon.com/512/685/685352.png" },
    },
    {
        id: "8",
        name: "Radiology",
        image: { uri: "https://cdn-icons-png.flaticon.com/512/1068/1068721.png" },
    },
];



 export default function HomeScreen() {
    return (
        <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
            <View style={ { marginTop:15, marginLeft:15, }}>
                <Text style={{ fontSize: 23, fontWeight :"bold" , color: "#007AFF",}} > HELLO..... </Text>
                <Text style={{ fontSize: 18,}} > How fell to day ...</Text>
            </View>
            <View style={styles.swiperBox}>
                <Swiper autoplay autoplayTimeout={3} showsPagination activeDotColor="#16a34a">
                    <Image source={{ uri: "https://picsum.photos/400/200?1" }} style={styles.banner} />
                    <Image source={{ uri: "https://picsum.photos/400/200?2" }} style={styles.banner} />
                    <Image source={{ uri: "https://picsum.photos/400/200?3" }} style={styles.banner} />
                </Swiper>
            </View>
            <Text style={{marginTop:10 , marginLeft:11,
                fontSize: 18,}}> Welcome to your Health Dashboard 🏥 </Text>

            {/* 🏥 Departments Section */}
            <View style={styles.sectionBox}>
                <Text style={styles.heading}>Departments....</Text>
                <FlatList
                    data={hospitalFacilities}
                    numColumns={2}
                    renderItem={({ item }) => <DepartmentCard {...item}/>}
                    keyExtractor={(item) => item.id}
                    scrollEnabled={false}
                />
            </View>


        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#fff",
    },
    swiperBox: {
        height: 200,
        width: "91%",
        alignSelf: "center",
        marginTop: 20,
        borderRadius: 15,
        overflow: "hidden",
        shadowColor: "#000",
        shadowOpacity: 0.2,
        shadowRadius: 5,
    },
    banner: {
        width: "100%",
        height: 200,
        borderRadius: 15,
    },
    sectionBox: {
        marginHorizontal: 10,
        backgroundColor: "#ebfefe",
        borderRadius: 10,
        padding: 10,
        marginVertical: 10,
        // elevation: 10,
        marginBottom: 35,

    },
    heading: {
        fontSize: 20,
        fontWeight: "bold",
        color: "#0F7AFF",
        marginBottom: 15,
        marginLeft:5,
    },
});

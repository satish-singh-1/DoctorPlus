import { StyleSheet, View, Text,  TouchableOpacity } from "react-native";
import { useNavigation } from "expo-router";
import { DrawerActions } from "@react-navigation/native";
import { EvilIcons, Ionicons } from "@expo/vector-icons";
import { SafeAreaView } from "react-native-safe-area-context";
const CustomHeader = () => {
    const navigation = useNavigation();

    return (
        <SafeAreaView style={styles.safeArea} edges={['top']}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.dispatch(DrawerActions.openDrawer())}>
                    <Ionicons size={28} name="menu-outline" color="#fff" />
                </TouchableOpacity>

               <Text className='text-xl text-white' >Hello</Text>

                <TouchableOpacity>
                    <EvilIcons size={50} name="search" color="#fff" />
                </TouchableOpacity>
            </View>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    safeArea: {
        backgroundColor: "#A7F7FA",
    },
    header: {
        height: 45,
        width: "100%",
        backgroundColor: "#A7F7FA",
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        paddingHorizontal: 0,
    },
    title: {
        fontSize: 24,
        color: "#fff",
        fontWeight: "600",
    },
});

export default CustomHeader;

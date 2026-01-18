import FontAwesome from '@expo/vector-icons/FontAwesome';
import { Tabs } from 'expo-router';
import CustomHeader from "@/src/components/customHeader";

export default function TabLayout() {
    return (
        <Tabs
            screenOptions={{ tabBarActiveTintColor: '#0aa9ae' ,

                header: () => <CustomHeader />,
                tabBarStyle:{
                backgroundColor:'#A7F7FA',
                    padding:'auto',
                    marginBottom:10,
                    borderTopLeftRadius: 25,
                    borderTopRightRadius: 25,
                    elevation: 8,
                    shadowRadius: 6,
                    position: "absolute",
                    shadowColor: "#000",
                    shadowOpacity: 0.1,
                    shadowOffset: { width: 0, height: -2 },

                    // transition: "background-color 0.3s",
                }
        }

        }>
            <Tabs.Screen
                name="index"
                options={{

                    title: 'Home',
                    tabBarIcon: ({ color }) => <FontAwesome size={28} name="home" color={color} />,
                }}
            />
            <Tabs.Screen
                name="search"
                options={{
                    title: 'Search',
                    tabBarIcon: ({ color }) => <FontAwesome size={28} name="cog" color={color} />,
                }}
            />
            <Tabs.Screen
                name="profile"
                options={{
                    title: 'Profile',
                    tabBarIcon: ({ color }) => <FontAwesome size={28} name="cog" color={color} />,
                }}
            />
        </Tabs>
    );
}

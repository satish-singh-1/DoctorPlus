import React from "react";
import {
    View,
    Text,
    TouchableOpacity,
    StyleSheet,
} from "react-native";
import { useForm, Controller } from "react-hook-form";
import {TextInput} from "react-native-gesture-handler";

export default function Signup() {
    const { control, handleSubmit} = useForm();

    const onSignup = (data: any) => {
        console.log("Signup Data:", data);

    };

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Sign Up</Text>

            <Controller
                control={control}
                name="name"
                rules={{ required: "Name is required" }}
                render={({ field: { onChange, value } }) => (
                    <TextInput
                        style={styles.input}
                        placeholder="Enter name"
                        value={value}
                        onChangeText={onChange}
                    />
                )}
            />


            <Controller
                control={control}
                name="email"
                rules={{
                    required: "Email is required",
                    pattern: {
                        value: /^\S+@\S+$/i,
                        message: "Invalid email",
                    },
                }}
                render={({ field: { onChange, value } }) => (
                    <TextInput
                        style={styles.input}
                        placeholder="Enter email"

                        value={value}
                        onChangeText={onChange}
                    />
                )}
            />


            <Controller
                control={control}
                name="password"
                rules={{
                    required: "Password is required",
                    minLength: {
                        value: 6,
                        message: "Minimum 6 characters",
                    },
                }}
                render={({ field: { onChange, value } }) => (
                    <TextInput
                        style={styles.input}
                        placeholder="Enter password"
                        value={value}
                        onChangeText={onChange}
                    />
                )}
            />

            <Controller
                control={control}
                name="confirmPassword"
                rules={{ required: "Confirm password is required" }}
                render={({ field: { onChange, value } }) => (
                    <TextInput
                        style={styles.input}
                        placeholder="Confirm password"
                        value={value}
                        onChangeText={onChange}
                    />
                )}
            />

            <TouchableOpacity
                style={styles.button}
                onPress={handleSubmit(onSignup)}
            >
                <Text style={styles.buttonText}>Create Account</Text>
            </TouchableOpacity>
        </View>
    );
}
const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: "center",
        padding: 20,
        backgroundColor: "#fff",
    },
    title: {
        fontSize: 28,
        fontWeight: "bold",
        textAlign: "center",
        marginBottom: 25,
    },
    input: {
        borderWidth: 1,
        borderColor: "#ccc",
        borderRadius: 8,
        padding: 12,
        marginBottom: 10,
    },
    button: {
        backgroundColor: "#28a745",
        padding: 15,
        borderRadius: 8,
        marginTop: 10,
    },
    buttonText: {
        color: "#fff",
        textAlign: "center",
        fontWeight: "bold",
    },
    error: {
        color: "red",
        fontSize: 12,
        marginBottom: 8,
    },
});


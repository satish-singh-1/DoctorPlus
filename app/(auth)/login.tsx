import {View, Text, StyleSheet, Button} from "react-native";
import {Controller ,useForm } from "react-hook-form";
import {TextInput} from "react-native-gesture-handler";


export default function Login() {
    // @ts-ignore
    // @ts-ignore
    const { control, handleSubmit,}= useForm;
     const onLogin= ( data: any) =>{
       console.log(data);
    }
    // @ts-ignore
    return (
        <View style={styles.container}>
            <View style={styles.title}>
                <Text>Login</Text>
                <Controller
                    control={control}
                    name="email"
                    rules={{ required: "Email is required",
                        pattern: {
                            value: /^\S+@\S+$/i,
                            message: "Invalid email",}}}
                    render={( { field :{ onChange , value}}  )=>(
                       <TextInput
                           style={styles.input}
                        value={ value}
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
                            message: "Minimum 6 characters"
                        }
                    }}
                    render={({ field: { onChange, value } }) => (
                        <TextInput
                            placeholder="Password"
                            secureTextEntry
                            value={value}
                            onChangeText={onChange}
                            style={styles.input}
                        />
                    )}
                />
                <View style={styles.buttons}>
                    <Button  title="Login" onPress={handleSubmit(onLogin)}  />
                </View>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
    },
    title: {
        marginBottom: 20,
    },
    input: {
        borderWidth: 1,
    },
    buttons: {
        marginBottom: 20,

    }
});

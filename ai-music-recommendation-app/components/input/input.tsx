import {
	type Control,
	type FieldPath,
	type FieldValues,
	useController,
} from "react-hook-form";
import { StyleSheet, Text } from "react-native";
import { TextInput, type TextInputProps } from "react-native-paper";

interface InputPropsT<T extends FieldValues> extends TextInputProps {
	name: FieldPath<T>;
	control: Control<T>;
}

function Input<T extends FieldValues>({
	control,
	name,
	children,
	...rest
}: InputPropsT<T>) {
	const { field, fieldState } = useController({
		control,
		defaultValue: "" as any,
		name,
	});

	return (
		<>
			<TextInput
				value={field.value}
				onChangeText={field.onChange}
				onBlur={field.onBlur}
				error={!!fieldState.error}
				{...rest}
			>
				{children}
			</TextInput>
			{fieldState.error && (
				<Text style={styles.errorMessage}>{fieldState.error.message}</Text>
			)}
		</>
	);
}
export default Input;

const styles = StyleSheet.create({
	errorMessage: {
		color: "red",
		fontSize: 12,
		marginTop: 2,
		marginLeft: 3,
	},
});

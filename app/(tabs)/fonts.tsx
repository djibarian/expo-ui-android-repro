import { Column, Host, Text, TextInput } from '@expo/ui'
import { Text as ComposeText } from '@expo/ui/jetpack-compose'
import { ScrollView, StyleSheet, Text as RNText } from 'react-native'

export default function FontsScreen() {
	return (
		<ScrollView contentContainerStyle={styles.screen}>
			<RNText style={styles.title}>Custom family + font weights</RNText>
			<RNText style={styles.note}>
				Registered through the expo-font plugin as a single "Rubik" family
				with 400, 700 and 400-italic faces.
			</RNText>

			<Host style={styles.textHost}>
				<Column spacing={18}>
					<Text
						textStyle={{ fontFamily: 'Rubik', fontSize: 26, fontWeight: '400' }}
					>
						Rubik 400
					</Text>
					<Text
						textStyle={{ fontFamily: 'Rubik', fontSize: 26, fontWeight: '700' }}
					>
						Rubik 700
					</Text>
					<ComposeText
						style={{ fontFamily: 'Rubik', fontStyle: 'italic', fontSize: 26 }}
					>
						Rubik 400 italic
					</ComposeText>
				</Column>
			</Host>

			<RNText style={styles.note}>
				TextInput textStyle, same family and weight:
			</RNText>
			<Host style={styles.inputHost}>
				<TextInput
					defaultValue='Rubik 700 input'
					textStyle={{ fontFamily: 'Rubik', fontSize: 20, fontWeight: '700' }}
				/>
			</Host>
		</ScrollView>
	)
}

const styles = StyleSheet.create({
	screen: {
		backgroundColor: '#ffffff',
		flexGrow: 1,
		gap: 16,
		padding: 20,
		paddingTop: 32
	},
	title: {
		color: '#111111',
		fontSize: 20,
		fontWeight: '600'
	},
	note: {
		color: '#333333',
		fontSize: 15,
		lineHeight: 21
	},
	textHost: {
		height: 140
	},
	inputHost: {
		backgroundColor: '#ffffff',
		borderColor: '#c8c8c8',
		borderRadius: 10,
		borderWidth: 1,
		height: 56,
		justifyContent: 'center',
		paddingHorizontal: 14
	}
})

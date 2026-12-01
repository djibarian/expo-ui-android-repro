import { useEffect, useRef, useState } from 'react'
import { Keyboard, Pressable, StyleSheet, Text, View } from 'react-native'
import { Host, TextInput, type TextInputRef } from '@expo/ui'

export default function FocusScreen() {
	const inputRef = useRef<TextInputRef>(null)
	const [value, setValue] = useState('')
	const [focused, setFocused] = useState(false)
	const [keyboardShown, setKeyboardShown] = useState(false)
	const [lastCall, setLastCall] = useState('not called yet')

	useEffect(() => {
		const shown = Keyboard.addListener('keyboardDidShow', () => setKeyboardShown(true))
		const hidden = Keyboard.addListener('keyboardDidHide', () => setKeyboardShown(false))
		return () => {
			shown.remove()
			hidden.remove()
		}
	}, [])

	const focus = () => {
		setLastCall(`focus() while focused=${focused}`)
		inputRef.current?.focus()
	}

	const blur = () => {
		setLastCall('blur()')
		inputRef.current?.blur()
	}

	return (
		<View style={styles.screen}>
			<Text style={styles.title}>ref.focus() on an already focused field</Text>
			<Text style={styles.step}>1. Tap the field and type something.</Text>
			<Text style={styles.step}>
				2. Dismiss the keyboard with the system back gesture. The field keeps
				focus.
			</Text>
			<Text style={styles.step}>3. Tap the focus button.</Text>

			<Host style={styles.fieldHost}>
				<TextInput
					ref={inputRef}
					defaultValue=''
					placeholder='Tap me'
					onChangeText={setValue}
					onFocus={() => setFocused(true)}
					onBlur={() => setFocused(false)}
					textStyle={{ fontSize: 17 }}
				/>
			</Host>

			<View style={styles.status}>
				<Text style={styles.statusLine}>focused: {String(focused)}</Text>
				<Text style={styles.statusLine}>
					keyboard: {keyboardShown ? 'shown' : 'hidden'}
				</Text>
				<Text style={styles.statusLine}>last call: {lastCall}</Text>
				<Text style={styles.statusLine}>value: {JSON.stringify(value)}</Text>
			</View>

			<Pressable
				style={styles.button}
				onPress={focus}
			>
				<Text style={styles.buttonLabel}>inputRef.current.focus()</Text>
			</Pressable>
			<Pressable
				style={[styles.button, styles.secondaryButton]}
				onPress={blur}
			>
				<Text style={[styles.buttonLabel, styles.secondaryLabel]}>
					inputRef.current.blur()
				</Text>
			</Pressable>
		</View>
	)
}

const styles = StyleSheet.create({
	screen: {
		backgroundColor: '#ffffff',
		flex: 1,
		gap: 12,
		padding: 20,
		paddingTop: 32
	},
	title: {
		color: '#111111',
		fontSize: 20,
		fontWeight: '600',
		marginBottom: 4
	},
	step: {
		color: '#333333',
		fontSize: 15,
		lineHeight: 21
	},
	fieldHost: {
		backgroundColor: '#ffffff',
		borderColor: '#c8c8c8',
		borderRadius: 10,
		borderWidth: 1,
		height: 56,
		justifyContent: 'center',
		marginTop: 8,
		paddingHorizontal: 14
	},
	status: {
		backgroundColor: '#f4f4f4',
		borderRadius: 10,
		gap: 4,
		padding: 12
	},
	statusLine: {
		color: '#222222',
		fontFamily: 'monospace',
		fontSize: 13
	},
	button: {
		alignItems: 'center',
		backgroundColor: '#111111',
		borderRadius: 10,
		paddingVertical: 14
	},
	buttonLabel: {
		color: '#ffffff',
		fontSize: 16,
		fontWeight: '600'
	},
	secondaryButton: {
		backgroundColor: '#ffffff',
		borderColor: '#c8c8c8',
		borderWidth: 1
	},
	secondaryLabel: {
		color: '#111111'
	}
})

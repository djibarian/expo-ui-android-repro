import { Tabs } from 'expo-router'
import { Text } from 'react-native'

export default function TabsLayout() {
	return (
		<Tabs>
			<Tabs.Screen
				name='index'
				options={{
					title: 'Focus',
					tabBarIcon: ({ color }) => (
						<Text style={{ color, fontSize: 18 }}>◎</Text>
					)
				}}
			/>
			<Tabs.Screen
				name='fonts'
				options={{
					title: 'Fonts',
					tabBarIcon: ({ color }) => (
						<Text style={{ color, fontSize: 18 }}>A</Text>
					)
				}}
			/>
		</Tabs>
	)
}

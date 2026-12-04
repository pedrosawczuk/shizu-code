import { StatusBar } from 'expo-status-bar'
import { useTranslation } from 'react-i18next'
import { StyleSheet, Text, View } from 'react-native'

export function App() {
	const { t } = useTranslation()

	return (
		<View style={styles.container}>
			<Text accessibilityRole="header" style={styles.title}>
				{t('app.name')}
			</Text>
			<StatusBar style="auto" />
		</View>
	)
}

const styles = StyleSheet.create({
	container: {
		flex: 1,
		alignItems: 'center',
		justifyContent: 'center',
		backgroundColor: '#ffffff',
	},
	title: {
		fontSize: 32,
		fontWeight: '700',
		color: '#111111',
	},
})

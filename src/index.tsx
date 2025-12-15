import { useLocalStorage } from '@reactuses/core';
import { LocationProvider, Route, Router, hydrate, lazy, prerender as ssr } from 'preact-iso';
import { useEffect } from 'preact/hooks';
import Header from './components/Header';
import theme from './lib/theme';
import './styles/root.css';

const Home = lazy(() => import('./pages/Home/index.js'));
const NotFound = lazy(() => import('./pages/404/index.js'));

export function App() {
	const [themeColor, setThemeColor] = useLocalStorage('theme', 'light');
	useEffect(() => {
		document.body.style.backgroundColor = theme.colors[themeColor].background;
	}, [themeColor]);
	return (
		<LocationProvider>
			<Header
				themeColor={themeColor}
				setThemeColor={setThemeColor}
			/>
			<main
				style={{
					margin: 0,
					padding: 0,
					color: theme.colors[themeColor].textContrast,
					flex: 'auto',
					display: 'flex',
					flexDirection: 'column',
				}}>
				<Router>
					<Route
						path='/'
						component={Home}
					/>
					<Route
						default
						component={NotFound}
					/>
				</Router>
			</main>
		</LocationProvider>
	);
}

if (typeof window !== 'undefined') {
	hydrate(<App />, document.getElementById('app'));
}

export async function prerender(data) {
	return await ssr(<App {...data} />);
}

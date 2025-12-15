import theme from '@/lib/theme';
import HeaderLink from './HeaderLink';

export default function Header({
	themeColor,
	setThemeColor,
}: {
	themeColor: string;
	setThemeColor: (x: string) => void;
}) {
	return (
		<header
			style={{
				backgroundColor: theme.colors[themeColor].foreground,
				display: 'flex',
				justifyContent: 'flex-start',
			}}>
			<nav style={{ display: 'flex' }}>
				<HeaderLink
					themeColor={themeColor}
					setThemeColor={setThemeColor}
					href='/'>
					Home
				</HeaderLink>
				<HeaderLink
					themeColor={themeColor}
					setThemeColor={setThemeColor}
					href='/404'>
					404
				</HeaderLink>
				<button
					type='button'
					onClick={() => {
						setThemeColor(
							themeColor === 'light' ? 'dark' : 'light'
						);
					}}>
					Change Theme
				</button>
			</nav>
		</header>
	);
}

import { type ComponentChildren } from 'preact';
import { useLocation } from 'preact-iso';
import theme from '@/lib/theme';

export interface LinkProps {
	href: string;
	children?: ComponentChildren;
	text?: string;
	themeColor: string;
	setThemeColor: (x: string) => void;
}

export default function HeaderLink(props: LinkProps) {
	const location = useLocation();
	return (
		<a
			href={props.href}
			class={location.url === props.href ? 'active' : null}
			style={{
				color: theme.colors[props.themeColor].text,
				backgroundColor:
					location.url === props.href ?
						theme.colors[props.themeColor].linkSelect
					:	theme.colors[props.themeColor].link,
				padding: '0.75rem',
				textDecoration: 'none',
			}}>
			{props.text}
			{props.children}
		</a>
	);
}

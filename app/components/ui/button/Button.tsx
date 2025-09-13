import { FC, PropsWithChildren } from 'react'
import styles from './Button.module.scss'

interface IButton {
	onClick: () => void
}

const Button: FC<PropsWithChildren<IButton>> = ({ children, onClick }) => {
	return (
		<button className={styles.button} onClick={onClick}>
			{children}
		</button>
	)
}

export default Button

import { FC } from 'react'

import styles from './Price.module.scss'

const Price: FC<{ price: number }> = ({ price }) => {
	return (
		<div className={styles.price}>
			<span style={{ color: '#F8AA86' }}>$</span> {price?.toLocaleString()}
		</div>
	)
}

export default Price

import { FC } from 'react'
import GoodItem from './GoodItem'

import styles from './Home.module.scss'
import { useGoods } from './useGoods'

const Home: FC = () => {
	const { goods } = useGoods()

	return (
		<div>
			<h1>Find your style</h1>
			<div className={styles.wrapper}>
				{goods.map(good => (
					<GoodItem item={good} key={good.id} />
				))}
			</div>
		</div>
	)
}

export default Home

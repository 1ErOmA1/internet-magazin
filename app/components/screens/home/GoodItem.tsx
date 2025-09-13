import Image from 'next/image'
import Link from 'next/link'
import { FC } from 'react'
import { IGoods } from '../../../interfaces/goods.interface'
import Price from '../../ui/price/Price'
import styles from './Home.module.scss'

const GoodItem: FC<{ item: IGoods }> = ({ item }) => {
	return (
		<Link href={`/product/${item.id}`}>
			<a>
				<Image src={item.image} alt={item.title} width={195} height={300} />
				<div className={styles.title}>
					<b>{item.title}</b>
				</div>
				<Price price={item.price} />
			</a>
		</Link>
	)
}

export default GoodItem

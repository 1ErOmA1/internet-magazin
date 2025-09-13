import Image from 'next/image'
import Link from 'next/link'
import { useRouter } from 'next/router'
import { FC } from 'react'
import { useActions } from '../../../hooks/useActions'
import Button from '../../ui/button/Button'
import Price from '../../ui/price/Price'

import styles from './Product.module.scss'
import { useProduct } from './useProduct'

const Product: FC = () => {
	const { query } = useRouter()
	const productId = Number(query?.id)

	const { product } = useProduct(productId)

	const { addToCart } = useActions()

	if (!product) return null

	return (
		<div className={styles.product}>
			<h1>{product.title}</h1>
			<Price price={product.price} />
			{product.image && (
				<Image
					src={product.image}
					alt={product.title}
					width={195}
					height={300}
				/>
			)}
			<div style={{ textAlign: 'center', marginTop: '1rem' }}>
				<Button onClick={() => addToCart(product)}>Add to cart</Button>
			</div>

			<Link href='/cart'>
				<a>Go to cart</a>
			</Link>
			<Link href='/'>
				<a>Go to home</a>
			</Link>
		</div>
	)
}

export default Product

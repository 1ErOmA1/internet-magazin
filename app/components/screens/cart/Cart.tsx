import Link from 'next/link'
import { FC } from 'react'
import { useActions } from '../../../hooks/useActions'
import { useTypedSelector } from '../../../hooks/useTypedSelector'
import GoodItem from '../home/GoodItem'

const Cart: FC = () => {
	const { items } = useTypedSelector(state => state.cart)

	const { removeFromCart } = useActions()

	return (
		<div>
			<h1>Cart</h1>

			{items.length ? (
				items.map(item => (
					<div key={item.product.id}>
						<GoodItem item={item.product} />
						<button onClick={() => removeFromCart(item.product.id)}>
							Remove
						</button>
					</div>
				))
			) : (
				<div>Cart is empty!</div>
			)}

			<Link href='/'>
				<a>Go to home</a>
			</Link>
		</div>
	)
}

export default Cart

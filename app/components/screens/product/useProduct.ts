import axios from 'axios'
import { useEffect, useState } from 'react'
import { IGoods } from '../../../interfaces/goods.interface'

export const useProduct = (productId?: number) => {
	const [product, setProduct] = useState<IGoods>({} as IGoods)

	useEffect(() => {
		if (!productId) return
		const fetchProduct = async () => {
			const { data } = await axios.get<IGoods>(
				`http://localhost:3004/goods/${productId}`
			)
			setProduct(data)
		}

		fetchProduct()
	}, [productId])

	return { product }
}

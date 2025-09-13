import axios from 'axios'
import { useEffect, useState } from 'react'
import { IGoods } from '../../../interfaces/goods.interface'

export const useGoods = () => {
	const [goods, setGoods] = useState<IGoods[]>([])

	useEffect(() => {
		const fetchGoods = async () => {
			const { data } = await axios.get<IGoods[]>('http://localhost:3004/goods')
			setGoods(data)
		}

		fetchGoods()
	}, [])

	return { goods }
}

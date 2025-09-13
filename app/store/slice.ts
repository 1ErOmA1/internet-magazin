import { createSlice, PayloadAction } from '@reduxjs/toolkit'
import { IGoods } from '../interfaces/goods.interface'
import { IInitialState } from './types'

const initialState: IInitialState = {
	items: []
}

export const cartSlice = createSlice({
	name: 'cart',
	initialState,
	reducers: {
		addToCart: (state, action: PayloadAction<IGoods>) => {
			state.items = [...state.items, { product: action.payload, quantity: 1 }]
		},
		removeFromCart: (state, action: PayloadAction<number>) => {
			state.items = state.items.filter(
				item => item.product.id !== action.payload
			)
		}
	}
})

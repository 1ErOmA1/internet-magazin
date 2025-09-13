import { IGoods } from '../interfaces/goods.interface'

export interface IItem {
	product: IGoods
	quantity: number
}

export interface IInitialState {
	items: IItem[]
}

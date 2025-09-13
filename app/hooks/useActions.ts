import { useDispatch } from 'react-redux'
import { bindActionCreators } from 'redux'
import { cartSlice } from '../store/slice'

const rootAction = {
	...cartSlice.actions
}

export const useActions = () => {
	const dispatch = useDispatch()

	return bindActionCreators(rootAction, dispatch)
}

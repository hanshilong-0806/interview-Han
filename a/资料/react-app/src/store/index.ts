import { legacy_createStore , applyMiddleware  } from 'redux'
import reducer from './reducers'
import thunk from 'redux-thunk'

export default legacy_createStore (reducer,applyMiddleware(thunk))
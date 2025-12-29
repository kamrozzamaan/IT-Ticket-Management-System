import { createStore } from 'redux';

import rootReducers from '../services/Reducer/index.js';

const store = createStore(rootReducers);

export default store;

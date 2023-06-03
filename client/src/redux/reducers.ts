import { combineReducers } from 'redux';

import Auth from './auth/reducers';
import Layout from './layout/reducers';
import PageTitle from './pageTitle/reducers';
import Students from './student/reducer';

export default combineReducers({
    Auth,
    Layout,
    PageTitle,
    Students,
});

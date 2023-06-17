import { combineReducers } from 'redux';

import Auth from './auth/reducers';
import Layout from './layout/reducers';
import PageTitle from './pageTitle/reducers';
import Students from './student/reducer';
import Tickets from './ticket/reducer';
import Loading from './loading/reducer';

export default combineReducers({
    Auth,
    Layout,
    PageTitle,
    Students,
    Tickets,
    Loading,
});

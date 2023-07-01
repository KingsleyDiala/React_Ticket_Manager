// all routes
import Routes from './routes/Routes';

// Actions
import { getTickets, getStudents } from './redux/actions';

// Hooks
import { useRedux } from './hooks';

// For Default import Theme.scss
import './assets/scss/Theme.scss';


const App = () => {
    const { dispatch, appSelector } = useRedux();
    const user = appSelector((state) => state.Auth.user);

    if (user) {
        dispatch(getStudents());
        dispatch(getTickets());
    } 

    return <Routes />;
};

export default App;

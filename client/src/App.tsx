// all routes
import Routes from './routes/Routes';

// helpers
// import { configureFakeBackend } from './helpers';

// For Default import Theme.scss
import './assets/scss/Theme.scss';

// import actions
import { getTickets } from './redux/actions';
import { getStudents } from './redux/actions';

// Redux
import { useDispatch } from 'react-redux';
import { useEffect } from 'react';


const App = () => {

    const dispatch = useDispatch();
    useEffect(() => {
        dispatch(getStudents())
        dispatch(getTickets())
    }, [dispatch])

    // configureFakeBackend();
    return <Routes />;
};

export default App;

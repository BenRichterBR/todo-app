//import dependencies
import Dashboard from './components/Dashboard';
import LoginPage from './components/LoginPage';
import PrivateRoutes from './utils/PrivateRoute';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css'

//show either the dashboard if the user is logged in, or the login page if not
export default function App() {

  return (
    <div id='main-page'>
      <Router>
        <Routes>
          <Route element={ <PrivateRoutes /> } />
            <Route element={ <Dashboard /> } path='/dashboard' exact />
          <Route element={ <LoginPage /> } path='/' />
        </Routes>
      </Router>
    </div>
  );
};
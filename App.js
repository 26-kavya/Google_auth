import Login from './components/Login';
import Signup from './components/Signup';
import Main from './components/Main';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import Toggle from './components/Toggle';

function PrivateRoute({children}){
  const token = localStorage.getItem('token');
  return token?children:<Navigate to ='/login'/>
}
function App() {
  return (
    <>
      {/* <Signup/>
      <Login/> */}
      {/* <Main/> */}
      {/* <Toggle/> */}
      <BrowserRouter>
      <Routes>
        <Route path="/" element={ 
          <PrivateRoute>
            <Main/>
          </PrivateRoute>
        }
        /> 
        <Route path="/login" element={<Login/>} />
        <Route path="/signup" element={<Signup/>} />
        <Route path="*" element={<Navigate to = '/' replace />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;

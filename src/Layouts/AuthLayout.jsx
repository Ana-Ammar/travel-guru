import { Outlet } from 'react-router';
import Navbar from '../Components/Navbar';

const AuthLayout = () => {
    return (
        <div>
            <Navbar textWhite={false} searchVisible={false}></Navbar>
            <Outlet></Outlet>
        </div>
    );
};

export default AuthLayout;
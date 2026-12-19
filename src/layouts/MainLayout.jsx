import { Outlet, ScrollRestoration, useLocation } from 'react-router-dom';

import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import TempOffer from '../components/packagespage-components/tempOffer';

export default function MainLayout() {
    const location = useLocation();

    return(
        <>
            { location.pathname.endsWith('/packages') ? <TempOffer /> : null }
            <Navbar />
            <Outlet />
            { location.pathname.endsWith('/packages') ? null : <Footer /> }

            <ScrollRestoration />
        </>
    )
}
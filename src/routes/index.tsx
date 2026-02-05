import { createBrowserRouter } from 'react-router';
import MainLayout from '../layouts/MainLayout';
import PaymentTimer from '../components/PaymentTimer';
import MyIntersectionObserver from '../components/MyIntersectionObserver';
import SearchComponent from '../components/SearchComponent';
import NumberGroupDisplay from '../components/NumberGroupDisplay';

// /profile
export const router = createBrowserRouter([
  {
    path: '/',
    Component: MainLayout,
    children: [
      { path: 'payment-timer', Component: PaymentTimer },
      { path: 'scroll', Component: MyIntersectionObserver },
      { path: 'debounced-search', Component: SearchComponent },
      { path: 'random-student', Component: NumberGroupDisplay }
      //   {
      //     Component: PublicOnly,
      //     children: [
      //       { path: 'register', Component: RegisterPage },
      //       { path: 'login', Component: LoginPage }
      //     ]
      //   },
      //   {
      //     Component: ProtectedRoute,
      //     children: [
      //       { index: true, Component: HomePage },
      //       { path: 'profile', Component: ProfilePage }
      //     ]
      //   }
    ]
  }
]);

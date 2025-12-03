import { createBrowserRouter } from 'react-router-dom';
import Layout from './components/Layout';
import HomePage from './pages/HomePage';
import BlogDetailPage from './pages/BlogDetailPage';
import NewsletterPage from './pages/NewsletterPage';

export const router = createBrowserRouter([
    {
        path: '/',
        element: <Layout />,
        children: [
            {
                index: true,
                element: <HomePage />,
            },
            {
                path: 'blog/:slug',
                element: <BlogDetailPage />,
            },
            {
                path: 'newsletter',
                element: <NewsletterPage />,
            },
        ],
    },
]);
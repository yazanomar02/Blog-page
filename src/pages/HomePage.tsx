import { useStore } from '../store';
import BlogCard from '../components/BlogCard';
import AllPostsSection from '../components/AllPostsSection';

const HomePage: React.FC = () => {
    const { getRecentPosts } = useStore();
    const recentPosts = getRecentPosts();

    return (
        <div className="container mx-auto px-4 py-8">
            <div className="text-center mb-12">
                <h1 className="text-[120px] md:text-[180px] font-extrabold text-black dark:text-white border-t border-b border-gray-300 py-6 leading-[0.9]">
                    THE BLOG
                </h1>
            </div>

            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
                Recent blog posts
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
                {recentPosts.map((post) => (
                    <BlogCard key={post.id} post={post} />
                ))}
            </div>

            <AllPostsSection 
                title="All blog posts"
                columnsClass="grid-cols-1 md:grid-cols-2 lg:grid-cols-3"
                showPagination={true}
            />
        </div>
    );
};

export default HomePage;
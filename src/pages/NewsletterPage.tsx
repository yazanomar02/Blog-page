import { useStore } from '../store';
import NewsletterForm from '../components/NewsletterForm';
import AllPostsSection from '../components/AllPostsSection';
import BlogCard from '../components/BlogCard';

const NewsletterPage = () => {
    const { getRecentPosts } = useStore();
    const recentPosts = getRecentPosts();

    return (
        <div className="container mx-auto px-4 py-8">
            <div className="mb-12 md:mb-16">
                <NewsletterForm />
            </div>

            <div className="md:hidden">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
                    Recent blog posts
                </h2>

                <div className="grid grid-cols-1 gap-6">
                    {recentPosts.map((post) => (
                        <BlogCard key={post.id} post={post} />
                    ))}
                </div>
            </div>

            <div className="hidden md:block">
                <AllPostsSection
                    title="All blog posts"
                    columnsClass="grid-cols-1 md:grid-cols-2 lg:grid-cols-3"
                    showPagination={true}
                />
            </div>
        </div>
    );
};

export default NewsletterPage;
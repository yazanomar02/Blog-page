import { useStore } from '../store';
import BlogCard from './BlogCard';
import Pagination from './Pagination';

interface AllPostsSectionProps {
    title?: string;
    columnsClass?: string;
    showPagination?: boolean;
}

const AllPostsSection: React.FC<AllPostsSectionProps> = ({
    title = "All blog posts",
    showPagination = true
}) => {
    const { getPaginatedPosts, getTotalPages } = useStore();
    const paginatedPosts = getPaginatedPosts();
    const totalPages = getTotalPages();

    return (
        <div className="w-full">
            {title && (
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-8">
                    {title}
                </h2>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-8">
                {paginatedPosts.map((post) => (
                    <BlogCard key={post.id} post={post} />
                ))}
            </div>

            {showPagination && totalPages > 1 && (
                <div className="mt-12 pt-8 border-t border-gray-200 dark:border-gray-700">
                    <div className="flex items-center justify-center">
                        <Pagination />
                    </div>
                </div>
            )}
        </div>
    );
};

export default AllPostsSection;
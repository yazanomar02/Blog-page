import { Link } from 'react-router-dom';
import type { BlogCardProps } from '../types';

const BlogCard = ({ post }: BlogCardProps) => {
    const getCategoryStyles = (category: string) => {
        let bgClass = 'bg-gray-100 dark:bg-gray-700';
        let textClass = 'text-gray-600 dark:text-gray-300';

        if (category === 'Design' || category.includes('Design')) {
            bgClass = 'bg-blue-100 dark:bg-blue-900/30';
            textClass = 'text-blue-600 dark:text-blue-400';
        } else if (category === 'Research' || category.includes('Research')) {
            bgClass = 'bg-green-100 dark:bg-green-900/30';
            textClass = 'text-green-600 dark:text-green-400';
        } else if (category === 'Presentation') {
            bgClass = 'bg-orange-100 dark:bg-orange-900/30';
            textClass = 'text-orange-600 dark:text-orange-400';
        } else if (category === 'Leadership' || category === 'Management') {
            bgClass = 'bg-red-100 dark:bg-red-900/30';
            textClass = 'text-red-600 dark:text-red-400';
        } else if (category === 'Product') {
            bgClass = 'bg-pink-100 dark:bg-pink-900/30';
            textClass = 'text-pink-600 dark:text-pink-400';
        } else if (category === 'Software Development' || category.includes('Development')) {
            bgClass = 'bg-cyan-100 dark:bg-cyan-900/30';
            textClass = 'text-cyan-600 dark:text-cyan-400';
        } else if (category === 'Interface') {
            bgClass = 'bg-emerald-100 dark:bg-emerald-900/30';
            textClass = 'text-emerald-600 dark:text-emerald-400';
        } else if (category === 'Frameworks') {
            bgClass = 'bg-indigo-100 dark:bg-indigo-900/30';
            textClass = 'text-indigo-600 dark:text-indigo-400';
        } else if (category === 'Podcasts') {
            bgClass = 'bg-violet-100 dark:bg-violet-900/30';
            textClass = 'text-violet-600 dark:text-violet-400';
        }

        return { bgClass, textClass };
    };

    return (
        <Link
            to={`/blog/${post.slug}`}
            className="bg-white dark:bg-gray-800 rounded-lg p-6 border border-gray-200 dark:border-gray-700 hover:shadow-lg transition-all duration-300 block no-underline"
        >
            <div className="mb-4 overflow-hidden rounded-lg">
                <img
                    src={post.featuredImage}
                    alt={post.title}
                    className="w-full h-48 object-cover hover:scale-105 transition-transform duration-300"
                />
            </div>

            <div className="mb-4">
                <div className="flex items-center text-sm text-gray-600 dark:text-gray-400">
                    <span className="font-medium text-gray-900 dark:text-white">{post.author}</span>
                    <span className="mx-2">•</span>
                    <span>{post.date}</span>
                </div>
            </div>

            <h3 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">
                {post.title}
            </h3>

            <p className="text-gray-600 dark:text-gray-400 mb-6 leading-relaxed">
                {post.excerpt}
            </p>

            <div className="flex flex-wrap gap-2">
                {post.categories.map((category, index) => {
                    const { bgClass, textClass } = getCategoryStyles(category);

                    return (
                        <span
                            key={index}
                            className={`px-3 py-1.5 text-xs font-medium rounded-full ${bgClass} ${textClass} border border-transparent hover:border-current transition-colors`}
                        >
                            {category}
                        </span>
                    );
                })}
            </div>
        </Link>
    );
};

export default BlogCard;
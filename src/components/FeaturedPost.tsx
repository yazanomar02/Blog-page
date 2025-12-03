import { Link } from 'react-router-dom';
import type { BlogPost } from '../types';

interface FeaturedPostProps {
    post: BlogPost;
}

const FeaturedPost = ({ post }: FeaturedPostProps) => {
    return (
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-blue-50 to-blue-100 dark:from-gray-800 dark:to-gray-900 mb-8">
            <div className="p-8 md:p-12">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                    <div className="space-y-6">
                        <div>
                            <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-white/80 dark:bg-gray-800/80 text-blue-700 dark:text-blue-300 mb-4">
                                Featured Post
                            </span>
                            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
                                {post.title}
                            </h1>
                        </div>

                        <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
                            {post.excerpt}
                        </p>

                        <div className="flex items-center space-x-3">
                            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center text-white font-bold">
                                YN
                            </div>
                            <div>
                                <div className="font-medium text-gray-900 dark:text-white">Your Name</div>
                                <div className="text-sm text-gray-600 dark:text-gray-400">1 Jan 2023</div>
                            </div>
                        </div>

                        <Link
                            to={`/blog/${post.slug}`}
                            className="inline-flex items-center px-6 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors"
                        >
                            Read Article
                        </Link>
                    </div>

                    <div className="relative">
                        <div className="relative rounded-xl overflow-hidden shadow-2xl">
                            <img
                                src={post.featuredImage}
                                alt={post.title}
                                className="w-full h-64 md:h-80 object-cover"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                        </div>

                        <div className="mt-4 text-center">
                            <p className="text-sm text-gray-600 dark:text-gray-400 italic">
                                Exploring catastrophic climate change scenarios
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default FeaturedPost;
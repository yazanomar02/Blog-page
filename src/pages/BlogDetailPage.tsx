import { useParams, Link } from 'react-router-dom';
import { useStore } from '../store';
import NewsletterForm from '../components/NewsletterForm';
import BlogCard from '../components/BlogCard';

const BlogDetailPage = () => {
    const { slug } = useParams();
    const { posts } = useStore();

    const post = posts.find((p) => p.slug === slug);
    const recentPosts = posts.filter(p => p.id !== post?.id).slice(0, 5);

    if (!post) {
        return <div className="text-center py-12">Post not found</div>;
    }

    const formatDate = (dateString: string) => {
        const date = new Date(dateString);
        const options: Intl.DateTimeFormatOptions = {
            weekday: 'long',
            day: 'numeric',
            month: 'short',
            year: 'numeric'
        };
        return date.toLocaleDateString('en-US', options);
    };

    return (
        <div className="max-w-7xl mx-auto px-4 py-8">
            <div className="flex flex-col lg:flex-row gap-12">
                <div className="lg:w-1/3 hidden lg:block">
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-8">
                        Recent blog posts
                    </h2>

                    <div className="space-y-10">
                        {recentPosts.map((recentPost) => (
                            <Link
                                to={`/blog/${recentPost.slug}`}
                                key={recentPost.id}
                                className="block group"
                            >
                                <div className="mb-4 overflow-hidden rounded-lg">
                                    <img
                                        src={recentPost.featuredImage}
                                        alt={recentPost.title}
                                        className="w-full h-48 object-cover hover:scale-105 transition-transform duration-300"
                                    />
                                </div>

                                <div className="mb-4">
                                    <span className="text-sm text-gray-600 dark:text-gray-400">
                                        {formatDate(recentPost.date)}
                                    </span>
                                </div>

                                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                                    {recentPost.title}
                                </h3>

                                <p className="text-gray-600 dark:text-gray-400 mb-4 line-clamp-3">
                                    {recentPost.excerpt}
                                </p>

                                <div className="flex flex-wrap gap-2">
                                    {recentPost.categories.map((category, index) => {
                                        let colorClass = 'text-gray-600 dark:text-gray-400';

                                        if (category === 'Design' || category.includes('Design')) {
                                            colorClass = 'text-blue-600 dark:text-blue-400';
                                        } else if (category === 'Research' || category.includes('Research')) {
                                            colorClass = 'text-green-600 dark:text-green-400';
                                        } else if (category === 'Presentation') {
                                            colorClass = 'text-orange-600 dark:text-orange-400';
                                        } else if (category === 'Leadership' || category === 'Management') {
                                            colorClass = 'text-red-600 dark:text-red-400';
                                        } else if (category === 'Product') {
                                            colorClass = 'text-pink-600 dark:text-pink-400';
                                        } else if (category === 'Software Development' || category.includes('Development')) {
                                            colorClass = 'text-cyan-600 dark:text-cyan-400';
                                        } else if (category === 'Interface') {
                                            colorClass = 'text-emerald-600 dark:text-emerald-400';
                                        } else if (category === 'Podcasts') {
                                            colorClass = 'text-violet-600 dark:text-violet-400';
                                        }

                                        return (
                                            <span
                                                key={index}
                                                className={`text-sm font-medium ${colorClass}`}
                                            >
                                                {category}
                                            </span>
                                        );
                                    })}
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>

                <div className="w-full lg:w-2/3">
                    <article>
                        <div className="mb-6">
                            <span
                                className="text-sm text-gray-600 dark:text-gray-400 font-bold"
                                style={{ color: 'rgba(127, 86, 217, 1)' }}
                            >
                                {formatDate(post.date)}
                            </span>
                        </div>

                        <div className="mb-8 overflow-hidden rounded-lg">
                            <img
                                src={post.featuredImage}
                                alt={post.title}
                                className="w-full h-64 md:h-80 object-cover hover:scale-105 transition-transform duration-300"
                            />
                        </div>

                        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
                            {post.title}
                        </h1>

                        <p className="text-xl text-gray-600 dark:text-gray-400 mb-8 leading-relaxed">
                            {post.excerpt}
                        </p>

                        <div className="flex flex-wrap gap-4 mb-10">
                            {post.categories.map((category, index) => {
                                let colorClass = 'text-gray-600 dark:text-gray-400';

                                if (category === 'Design' || category.includes('Design')) {
                                    colorClass = 'text-blue-600 dark:text-blue-400';
                                } else if (category === 'Research' || category.includes('Research')) {
                                    colorClass = 'text-green-600 dark:text-green-400';
                                } else if (category === 'Presentation') {
                                    colorClass = 'text-orange-600 dark:text-orange-400';
                                } else if (category === 'Leadership' || category === 'Management') {
                                    colorClass = 'text-red-600 dark:text-red-400';
                                } else if (category === 'Product') {
                                    colorClass = 'text-pink-600 dark:text-pink-400';
                                } else if (category === 'Software Development' || category.includes('Development')) {
                                    colorClass = 'text-cyan-600 dark:text-cyan-400';
                                } else if (category === 'Interface') {
                                    colorClass = 'text-emerald-600 dark:text-emerald-400';
                                } else if (category === 'Podcasts') {
                                    colorClass = 'text-violet-600 dark:text-violet-400';
                                }

                                return (
                                    <span
                                        key={index}
                                        className={`text-sm font-medium ${colorClass}`}
                                    >
                                        {category}
                                    </span>
                                );
                            })}
                        </div>

                        <div className="prose prose-lg dark:prose-invert max-w-none">
                            {post.content.map((section, index) => {
                                if (section.type === 'paragraph') {
                                    return (
                                        <p key={index} className="text-gray-600 dark:text-gray-400 mb-6 leading-relaxed">
                                            {section.data}
                                        </p>
                                    );
                                }
                                if (section.type === 'heading') {
                                    return (
                                        <h2 key={index} className="text-2xl font-bold text-gray-900 dark:text-white mt-12 mb-6">
                                            {section.data}
                                        </h2>
                                    );
                                }
                                if (section.type === 'image' && section.imageUrl) {
                                    return (
                                        <div key={index} className="my-12">
                                            <img
                                                src={section.imageUrl}
                                                alt={section.alt || section.data}
                                                className="w-full rounded-lg"
                                            />
                                            {section.alt && (
                                                <p className="text-center text-gray-500 dark:text-gray-400 mt-3 text-sm">
                                                    {section.alt}
                                                </p>
                                            )}
                                        </div>
                                    );
                                }
                                return null;
                            })}
                        </div>
                        <div className="mt-16 hidden lg:block">
                            <NewsletterForm />
                        </div>
                    </article>
                </div>
            </div>

            <div className="mt-16 lg:hidden">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-8">
                    Recent blog posts
                </h2>

                <div className="space-y-6">
                    {recentPosts.map((recentPost) => (
                        <BlogCard
                            key={recentPost.id}
                            post={recentPost}
                        />
                    ))}
                </div>
            </div>

            <div className="mt-16 md:hidden">
                <NewsletterForm />
            </div>

            <div className="mt-16 hidden md:block lg:hidden w-full">
                <NewsletterForm />
            </div>

        </div>
    );
};

export default BlogDetailPage;
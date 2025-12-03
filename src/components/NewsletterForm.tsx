import { useState } from 'react';

const NewsletterForm = () => {
    const [email, setEmail] = useState('');
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (email) {
            setSubmitted(true);
            setTimeout(() => {
                setSubmitted(false);
                setEmail('');
            }, 3000);
        }
    };

    return (
        <div className="w-full max-w-2xl mx-auto space-y-6 text-center">
            <div className="space-y-4">
                <h2
                    className="text-[18px] font-bold leading-tight"
                    style={{ color: 'rgba(127, 86, 217, 1)' }}
                >
                    Newsletters
                </h2>

                <p className="text-[48px] font-medium text-gray-800 dark:text-gray-200">
                    Stories and interviews
                </p>
            </div>

            <p className="text-[20px] text-gray-600 dark:text-gray-400">
                Subscribe to learn about new product features, the latest in technology,
                <br />
                solutions, and updates.
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
                <div className="flex flex-col sm:flex-row gap-3 max-w-max mx-auto">
                    <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Enter your email"
                        className="w-full sm:w-[360px] h-12 px-4 rounded-md border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-[15px]"
                        required
                    />
                    <button
                        type="submit"
                        className="w-full sm:w-auto px-6 py-3 bg-gray-900 dark:bg-gray-800 text-white font-medium rounded-md hover:bg-gray-800 dark:hover:bg-gray-700 transition-colors duration-300 whitespace-nowrap text-[15px]"
                        style={{ backgroundColor: 'rgba(127, 86, 217, 1)' }}
                    >
                        {submitted ? 'Subscribed!' : 'Subscribe'}
                    </button>
                </div>
            </form>

            <p className="text-sm text-gray-500 dark:text-gray-400">
                We care about your data in our{' '}
                <a href="#" className="underline hover:no-underline">
                    privacy policy
                </a>
            </p>
        </div>
    );
};

export default NewsletterForm;
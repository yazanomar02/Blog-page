const Footer = () => {
    return (
        <footer className="mt-12 border-t border-gray-200 dark:border-gray-800 py-8">
            <div className="container mx-auto px-4">
                <div className="flex flex-col md:flex-row justify-between items-center">
                    <div className="mt-4 md:mt-0">
                        <p className="text-gray-600 dark:text-gray-400">© 2023</p>
                    </div>
                    
                    <div className="flex flex-col items-center space-y-4 mb-6 md:mb-0 md:flex-row md:space-y-0 md:space-x-6">
                        <a href="#" className="text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white">Twitter</a>
                        <a href="#" className="text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white">LinkedIn</a>
                        <a href="#" className="text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white">Email</a>
                        <a href="#" className="text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white">RSS feed</a>
                        <a href="#" className="text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white">Add to Feedly</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
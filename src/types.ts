export interface BlogPost {
    id: number;
    title: string;
    slug: string;
    excerpt: string;
    content: {
        type: 'paragraph' | 'image' | 'heading';
        data: string;
        imageUrl?: string;
        alt?: string;
    }[];
    author: string;
    date: string;
    readTime: string;
    categories: string[];
    featuredImage: string;
}

export interface BlogCardProps {
    post: BlogPost;
}

export interface ButtonProps {
    children: React.ReactNode;
    onClick?: () => void;
    type?: 'button' | 'submit';
    className?: string;
}

export interface InputProps {
    value: string;
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
    placeholder?: string;
}
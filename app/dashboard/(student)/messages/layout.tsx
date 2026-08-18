import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Messages',
    description: 'Chat with your connections — job applications, freelance clients, and more.',
};

export default function MessagesLayout({ children }: { children: React.ReactNode }) {
    return <>{children}</>;
}

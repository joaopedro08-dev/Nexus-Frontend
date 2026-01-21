import { API_BASE } from "@/routes/api";

export const getMessages = async () => {
    const query = `
        query GetMessages {
            getMessages {
                id text sender imageUrl createdAt
            }
        }
    `;

    const response = await fetch(API_BASE, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query }),
    });

    const result = await response.json();
    return result.data.getMessages;
};
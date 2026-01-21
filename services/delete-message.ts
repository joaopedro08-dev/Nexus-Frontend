import { API_BASE } from "@/routes/api";

export const deleteAllMessages = async () => {
    const query = `
        mutation DeleteAllMessages {
            deleteAllMessages
        }
    `;

    try {
        const response = await fetch(API_BASE, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ query }),
        });

        const result = await response.json();

        if (result.errors) {
            console.error("Erro no GraphQL:", result.errors);
            return null;
        }

        return result.data.deleteAllMessages;
    } catch (error) {
        console.error("Erro ao deletar histórico:", error);
        return null;
    }
};
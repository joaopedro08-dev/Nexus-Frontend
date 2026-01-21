import { API_BASE } from "@/routes/api";

export const sendMessage = async (text: string, image?: string) => {
    const response = await fetch(API_BASE, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            query: `
                mutation SendMessage($text: String!, $image: String) {
                    sendMessage(text: $text, image: $image) {
                        id
                        text
                        createdAt
                    }
                }
            `,
            variables: { text, image }
        })
    });

    const result = await response.json();

    if (result.errors) {
        console.error("Erro no GraphQL:", result.errors);
        throw new Error(result.errors[0].message);
    }

    if (!result.data) {
        console.error("Resposta nula do servidor:", result);
        throw new Error("O servidor não retornou dados.");
    }

    return result.data.sendMessage;
};
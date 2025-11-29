export const API_URL = 'http://localhost:3000/api';

export async function fetchApi(endpoint, options = {}) {
    try {
        const response = await fetch(`${API_URL}${endpoint}`, options);
        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.error || 'Erro na requisição');
        }
        return await response.json();
    } catch (error) {
        console.error("Erro API:", error);
        throw error;
    }
}
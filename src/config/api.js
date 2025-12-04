const api_url = "http://localhost:8080";
const balanca_url = "http://127.0.0.1:5000"

export const apiClient = async (endpoint, options = {}) => {


    const headers = {
        'Content-Type': 'application/json',
        ...options.headers,
    }

    const response = await fetch(`${api_url}/${endpoint}`, {
        ...options,
        headers,
    });
    return response.json();
};

export const apiClientBalanca = async (endpoint, options = {}) => {


    const headers = {
        'Content-Type': 'application/json',
        ...options.headers,
    }

    const response = await fetch(`${balanca_url}/${endpoint}`, {
        ...options,
        headers,
    });
    return response.json();
};
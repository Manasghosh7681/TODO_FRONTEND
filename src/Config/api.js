import axios from 'axios'

export const api = axios.create({
    baseURL: import.meta.env.VITE_BASE_URL,
    headers: {
        'Content-Type': 'application/json'
    }
})

api.interceptors.request.use((config) => {
    const token = sessionStorage.getItem('Authtoken')

    if (token) {
        config.headers.Authorization = `Bearer ${token}`
    }
    return config;

},
    (error) => Promise.reject(error)
)
api.interceptors.response.use(
    (response) => response,
    async (error) => {

        const originalRequest = error.config;

        if (error.response?.status === 401 && !originalRequest._retry) {

            originalRequest._retry = true;

            try {
                const refrehToken = sessionStorage.getItem('Refreshtoken');

                const res = await axios.post(
                    `${import.meta.env.VITE_BASE_URL}/refresh`,
                    { refrehToken }
                );

                const newAccessToken = res.data.data.accessToken;

                sessionStorage.setItem('Authtoken', newAccessToken);

                originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;

                return api(originalRequest); // retry old request

            } catch (err) {
                sessionStorage.clear();
                window.location.href = "/login";
                return Promise.reject(err);
            }
        }

        return Promise.reject(error);
    }
);


export const apipaths = {
    register: `/Register`,
    login: '/login',
    addTask: '/create',
    showTask:'/task',
    updateTask:'/update',
    deleteTask:'/delete'
}

function getConfig() {
    const token = localStorage.getItem("authToken") || "";
    return {
        headers: {
            'Content-Type': 'application/json',
            ...(token &&
                { 'Authorization': `Bearer ${token}` }
            )
        }
    }
};
export default getConfig;

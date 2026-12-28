
// FastAPI backend URL
const API_BASE_URL = "http://127.0.0.1:8000";

// Function to check backend health
export const checkBackendHealth = async () => {
  try {
    const response = await fetch(`${API_BASE_URL}/health`);

    if (!response.ok) {
      throw new Error("Backend health check failed");
    }

    const data = await response.json();

    return data;

  } catch (error) {
    console.error("Backend connection error:", error);
    throw error;
  }
};


export type RegisterData = {
  username: string;
  email: string;
  password: string;
};

export type LoginData = {
  email: string;
  password: string;
};

export type AuthResponse = {
  id: number;
  username: string;
  email: string;
  message: string;
};

const API_URL =
  process.env.NEXT_PUBLIC_API_AUTH_REGISTER ||
  "http://192.168.100.78:8080/auth";

async function handleResponse(
  response: Response
): Promise<AuthResponse> {
  const text = await response.text();

  let result: any = {};

  try {
    result = text ? JSON.parse(text) : {};
  } catch {
    result = {};
  }

  if (!response.ok) {
    console.error("Backend response:", response.status, result);

    throw new Error(
      result.message ||
      result.detail ||
      result.error ||
      `Request failed: ${response.status}`
    );
  }

  return result as AuthResponse;
}

export async function registerUser(
  data: RegisterData
): Promise<AuthResponse> {
  const response = await fetch(`${API_URL}/register`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  return handleResponse(response);
}

export async function loginUser(
  data: LoginData
): Promise<AuthResponse> {
  const response = await fetch(`${API_URL}/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  return handleResponse(response);
}

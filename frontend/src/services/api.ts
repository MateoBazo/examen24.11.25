import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

export interface News {
  id: number;
  titulo: string;
  contenido: string;
  categoria: string;
  imagen: string;
  fecha: string;
}

export interface CrearNews {
  titulo: string;
  contenido: string;
  categoria: string;
  imagen: string;
}

export const newsService = {
  getAllNews: async (): Promise<News[]> => {
    const response = await axios.get(`${API_URL}/news`);
    return response.data;
  },

  getNewsByCategory: async (categoria: string): Promise<News[]> => {
    const response = await axios.get(`${API_URL}/news?categoria=${categoria}`);
    return response.data;
  },

  getNewsById: async (id: number): Promise<News> => {
    const response = await axios.get(`${API_URL}/news/${id}`);
    return response.data;
  },

  createNews: async (datos: CrearNews): Promise<News> => {
    const response = await axios.post(`${API_URL}/news`, datos);
    return response.data;
  }
};

export const chatService = {
  sendMessage: async (mensaje: string): Promise<string> => {
    const response = await axios.post(`${API_URL}/chat`, { message: mensaje });
    return response.data.response;
  }
};
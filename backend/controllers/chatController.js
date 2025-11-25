class ChatController {
  static async chatWithIA(req, res) {
    const { message } = req.body;

    if (!message) {
      return res.status(400).json({ error: 'Mensaje vacío' });
    }

    try {
      console.log('Enviando mensaje a Ollama:', message);
      
      const response = await fetch('http://localhost:11434/api/generate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model: 'gemma2',
          prompt: message,
          stream: false
        })
      });

      if (!response.ok) {
        throw new Error(`Error de Ollama: ${response.status}`);
      }

      const data = await response.json();
      console.log('Respuesta de Ollama recibida');
      
      res.json({ response: data.response });
      
    } catch (error) {
      console.error('Error con Ollama:', error.message);
      res.status(500).json({ 
        error: 'Error al conectar con Ollama. Asegúrate de que Ollama esté corriendo con: ollama serve' 
      });
    }
  }
}

module.exports = ChatController;
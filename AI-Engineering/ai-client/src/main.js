
import './style.css'

document.querySelector('#app').innerHTML = `
  <main>
    <h1>Local AI</h1>
    <p>Powered by Ollama</p>

    <textarea
      id="prompt"
      placeholder="Ask me anything..."
    ></textarea>

    <button id="send">Send</button>

    <pre id="response"></pre>
  </main>
`

const prompt = document.querySelector('#prompt')
const response = document.querySelector('#response')
const send = document.querySelector('#send')

send.addEventListener('click', async () => {
  const message = prompt.value.trim()

  if (!message) return

  response.textContent = 'Thinking...'
  send.disabled = true

  try {
    const result = await fetch(
      'http://localhost:11434/api/generate',
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          model: 'llama3.2:latest',
          prompt: message,
          stream: false
        })
      }
    )

    if (!result.ok) {
      throw new Error(`Ollama error: ${result.status}`)
    }

    const data = await result.json()
    response.textContent = data.response

  } catch (error) {
    response.textContent = error.message
  } finally {
    send.disabled = false
  }
})

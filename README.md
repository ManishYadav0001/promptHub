# AI Hub - Multi-Model AI Comparison Tool

A modern web application that allows you to compare responses from multiple AI models using the OpenRouter API. Built with Next.js and Tailwind CSS.

## Features

- 🚀 **Multiple AI Models**: Compare responses from GPT-4, Claude, Llama, Gemini, and more
- 🎨 **Modern UI**: Clean, responsive design with Tailwind CSS
- ⚡ **Real-time**: Send prompts to multiple models simultaneously
- 🏆 **Best Response**: Automatically highlights the best response based on length
- 📱 **Responsive**: Works on desktop and mobile devices
- 🔧 **Modular**: Well-organized React components

## Supported AI Models

- OpenAI GPT-4o, GPT-4o Mini, GPT-3.5 Turbo
- Anthropic Claude 3.5 Sonnet, Claude 3 Haiku
- Meta Llama 3.1 (405B, 70B)
- Google Gemini Pro 1.5
- Mistral 7B Instruct
- Cohere Command R+

## Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment Variables

Create a `.env.local` file in the root directory:

```bash
# OpenRouter API Configuration
# Get your API key from: https://openrouter.ai/keys
OPENROUTER_API_KEY=your_openrouter_api_key_here

# Optional: Your app URL for OpenRouter referrer
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### 3. Get OpenRouter API Key

1. Visit [OpenRouter](https://openrouter.ai/)
2. Sign up for an account
3. Go to [API Keys](https://openrouter.ai/keys)
4. Create a new API key
5. Add it to your `.env.local` file

### 4. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## How to Use

1. **Select Models**: Choose one or more AI models from the left sidebar
2. **Enter Prompt**: Type your question or prompt in the input box at the bottom
3. **Send**: Press Enter or click Send to get responses from all selected models
4. **Compare**: View responses in individual cards and see the "Best Response" highlighted
5. **Iterate**: Try different prompts and model combinations

## Project Structure

```
src/
├── app/
│   ├── api/
│   │   ├── models/route.js    # Fetch available AI models
│   │   └── chat/route.js      # Send prompts to AI models
│   ├── layout.js              # Root layout component
│   └── page.js                # Main page component
├── components/
│   ├── ModelSelector.js       # AI model selection component
│   ├── AIResponseCard.js      # Individual response display
│   ├── PromptInput.js         # Sticky prompt input
│   └── BestResponseSection.js # Best response highlight
└── globals.css                # Global styles
```

## API Routes

- `GET /api/models` - Fetch available AI models from OpenRouter
- `POST /api/chat` - Send prompts to selected AI models

## Error Handling

The app includes comprehensive error handling:
- API failures fall back to predefined model list
- Individual model errors are displayed in response cards
- Loading states with spinners and progress indicators
- User-friendly error messages

## Future Enhancements

- User upvoting system for better "best response" selection
- Response quality metrics
- Conversation history
- Model performance analytics
- Custom model selection
- Export responses to various formats

## Tech Stack

- **Framework**: Next.js 15
- **Styling**: Tailwind CSS
- **API**: OpenRouter API
- **HTTP Client**: Fetch API
- **Icons**: Heroicons (SVG)

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

MIT License - feel free to use this project for personal or commercial purposes.
# 🍣 Sushi Rock Store

A modern, simple, interactive sushi ordering web application built with vanilla JavaScript and Webpack.

This project its just a fun way to mess up with JS and Webpack

## 📋 Features

- **Dynamic Menu**: Sushi items are loaded from JSON data and displayed randomly
- **Interactive Shopping Cart**: Add/remove items with visual feedback
- **Smart Limits**: Maximum of 3 items with visual warnings
- **Responsive Design**: Clean, modern CSS styling
- **Real-time Updates**: Instant cart updates and item management
- **Clear Functionality**: One-click cart clearing

## 🛠️ Technologies Used

- **Frontend**: HTML5, CSS3, Vanilla JavaScript
- **Build Tool**: Webpack 5
- **Development**: Webpack Dev Server with hot reload
- **Module System**: CommonJS
- **Data Management**: JSON-based product catalog

## 🚀 Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm (Node Package Manager)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd sushi_store
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run serve
   ```
   Open [http://localhost:8080](http://localhost:8080) to view it in the browser.

## 📜 Available Scripts

| Command | Description |
|---------|-------------|
| `npm run serve` | Starts development server with hot reload |
| `npm run build` | Builds the project for production |
| `npm run watch` | Builds and watches for file changes |

## 📁 Project Structure

```
sushi_store/
├── src/
│   ├── app.js              # Main application logic
│   ├── register.js         # User registration functionality
│   ├── util.js             # Utility functions
│   ├── sushi-service.js    # Sushi data management
│   ├── sushi-data.json     # Product catalog
│   ├── index.html          # Main HTML template
│   ├── css/
│   │   ├── reset.css       # CSS reset
│   │   └── styles.css      # Main styles
│   └── img/                # Image assets
├── dist/                   # Built files (auto-generated)
├── webpack.config.js       # Webpack configuration
├── package.json           # Project dependencies
└── README.md              # This file
```

## 🍣 How to Use

1. **Browse Menu**: View the randomly generated sushi selection
2. **Add to Cart**: Click on any sushi item to add it to your cart
3. **Remove Items**: Click on items in the cart to remove them
4. **Clear Cart**: Use the red "✕ Clear" button to empty the cart
5. **Monitor Limits**: Watch for warnings when approaching the 3-item limit

## 🎯 Features in Detail

### Dynamic Menu Generation
- Sushi items are loaded from `sushi-data.json`
- Menu displays 16 items in random order
- Each item has unique tracking for cart management

### Smart Shopping Cart
- Visual feedback for all actions
- Maximum 3 items with clear warnings
- Individual item removal by clicking
- One-click cart clearing
- Console logging for debugging

### Responsive Design
- Clean, modern interface
- Hover effects and visual feedback
- Mobile-friendly layout
- Consistent styling throughout

## 🔧 Configuration

### Adding New Sushi Items

Edit `src/sushi-data.json`:

```json
{
  "id": "new-sushi",
  "name": "New Sushi Name",
  "image": "./img/new-sushi.png"
}
```

### Customizing Cart Limits

Modify `MAX_ITEMS` in `src/app.js`:

```javascript
const MAX_ITEMS = 5; // Change to desired limit
```

## 🎨 Styling

The application uses a custom CSS framework with:
- CSS Grid for menu layout
- Flexbox for cart container
- Custom color scheme with grays and accent colors
- Hover effects and transitions
- Google Fonts integration

## 🐛 Development

### Hot Reload
The development server supports hot reload - changes to source files will automatically update the browser.

### Debugging
All cart operations are logged to the browser console with prefixes:
- `[NEW]` - Item added to cart
- `[REMOVE]` - Item removed from cart  
- `[CLEAR]` - Cart cleared

### Building for Production
```bash
npm run build
```
This creates optimized files in the `dist/` directory.

## 📝 License

ISC License - see package.json for details.

## 👨‍💻 Author

**ChicoRafa**

## 🤝 Contributing

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

*Built with ❤️ and lots of 🍣*
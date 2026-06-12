const proxies = {
    // Existing client
    'gabulkfashionstudio.org.ng': {
        target: 'https://beresdowds-afk.github.io/gabulk-fashion-studio',
        changeOrigin: true,
    },
    
    // New client 1
    'east-forte-fabrications.com': {
        target: 'https://beresdowds-afk.github.io/east-forte',
        changeOrigin: true,
    },
    
    // New client 2
    'fysora-investments.org': {
        target: 'https://fysora-investments.netlify.app',
        changeOrigin: true,
    },
    
    // New client 3 - even works with different hosts
    'client-name.com': {
        target: 'https://any-hosting-platform.com/client-site',
        changeOrigin: true,
    }
};cat > proxy.js << 'EOF'
const express = require('express');
const { createProxyMiddleware } = require('http-proxy-middleware');

const app = express();

const proxies = {
    'gabulkfashionstudio.org.ng': {
        target: 'https://beresdowds-afk.github.io/gabulk-fashion-studio',
        changeOrigin: true,
        pathRewrite: {
            '^/': '/'
        }
    }
};

app.use((req, res, next) => {
    const host = req.headers.host?.replace('www.', '');
    const config = proxies[host];
    
    if (config) {
        return createProxyMiddleware(config)(req, res, next);
    }
    
    res.status(404).send('No proxy configured for this domain');
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Reverse proxy running on port ${PORT}`);
    console.log('Configured domains:', Object.keys(proxies).join(', '));
});
EOF

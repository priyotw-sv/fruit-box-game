exports.handler = async function(event, context) {
    // This code runs on Netlify's server, not the user's browser.
    // They cannot see this file.
    
    return {
        statusCode: 200,
        body: JSON.stringify({
            iceServers: [
                { url: 'stun:stun.l.google.com:19302' },
                {
                    urls: "turn:global.turn.metered.ca:80",
                    username: process.env.TURN_USERNAME, // We read from secret vault
                    credential: process.env.TURN_PASSWORD // We read from secret vault
                },
                {
                    urls: "turn:global.turn.metered.ca:443",
                    username: process.env.TURN_USERNAME,
                    credential: process.env.TURN_PASSWORD
                }
            ]
        })
    };
};
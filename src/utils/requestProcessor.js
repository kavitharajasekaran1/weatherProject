const request = require('superagent');
const { API_KEY }= require('../config');


const requestProcessor = async (url) =>{
    try {
        const response = await request
            .get(url)
            .set('User-Agent', API_KEY )
            .set('Accept', 'application/geo+json');
        return response.body;
    } catch (error) {
        throw new Error(`Failed to fetch response data: ${error.message}`);
    
    }
}
module.exports = requestProcessor;
import axios from "axios";

/**
 * @typedef {Object} HttpingResponse
 * @property {any} url
 * @property {any} headers
 * @property {number} started
 * @property {number} finished
 * @property {number} timeTaken
 * @property {boolean} success
 * @property {number} statuscode
 * @property {unknown} error
 */

/** @type {import('./$types').RequestHandler} */
export async function POST({ request }) {

    const headers = new Headers();
    headers.set('Access-Control-Allow-Origin', '*');
    headers.set('Access-Control-Allow-Headers', 'Content-Type');
    headers.set('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');

    // Get current unix time
    let now = Date.now();

    let body = await request.json();
    let url = body.url;

    /** @type {HttpingResponse} */
    let jsonResponse = {
        url: url,
        headers: {},
        started: now,
        finished: 0,
        timeTaken: 0,
        success: false,
        statuscode: 0,
        error: null
    }

    // Send HEAD request
    try {
        let response = await axios.head(url, {timeout: 15000});
        jsonResponse.finished = Date.now();
        jsonResponse.timeTaken = jsonResponse.finished - now;
        jsonResponse.headers = response.headers;
        jsonResponse.statuscode = response.status;
        jsonResponse.success = true;
        return new Response(JSON.stringify(jsonResponse), { headers });
    } catch (error) {
        jsonResponse.finished = Date.now();
        jsonResponse.timeTaken = jsonResponse.finished - now;
        jsonResponse.error = error
        jsonResponse.success = false;
        return new Response(JSON.stringify(jsonResponse), { headers });
    }

}

/** @type {import('./$types').RequestHandler} */
export async function OPTIONS() {
    const headers = new Headers();
    headers.set('Access-Control-Allow-Origin', '*');
    headers.set('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
    headers.set('Access-Control-Allow-Headers', 'Content-Type');
    return new Response(null, { headers });
}
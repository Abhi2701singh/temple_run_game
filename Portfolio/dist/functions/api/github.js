/**
 * Cloudflare Pages Function: GET /api/github
 * Proxies GitHub user details for Abhi2701Singh with caching.
 */
export async function onRequestGet(context) {
    const username = 'Abhi2701Singh';
    const apiUrl = `https://api.github.com/users/${username}`;

    try {
        const ghResponse = await fetch(apiUrl, {
            headers: {
                'User-Agent': 'Cloudflare-Pages-Portfolio',
                'Accept': 'application/vnd.github.v3+json'
            },
            cf: {
                cacheTtl: 3600,
                cacheEverything: true
            }
        });

        if (ghResponse.ok) {
            const data = await ghResponse.json();
            return new Response(JSON.stringify({
                username: data.login,
                name: data.name,
                public_repos: data.public_repos,
                followers: data.followers,
                avatar_url: data.avatar_url,
                bio: data.bio,
                html_url: data.html_url
            }), {
                status: 200,
                headers: {
                    'Content-Type': 'application/json',
                    'Cache-Control': 'public, max-age=3600'
                }
            });
        }

        // Fallback if rate-limited
        return new Response(JSON.stringify({
            username: username,
            public_repos: 12,
            followers: 5,
            avatar_url: `https://github.com/identicons/${username}.png`,
            html_url: `https://github.com/${username}`
        }), {
            status: 200,
            headers: { 'Content-Type': 'application/json' }
        });
    } catch (err) {
        return new Response(JSON.stringify({
            username: username,
            public_repos: 12,
            followers: 5,
            avatar_url: `https://github.com/identicons/${username}.png`,
            html_url: `https://github.com/${username}`
        }), {
            status: 200,
            headers: { 'Content-Type': 'application/json' }
        });
    }
}

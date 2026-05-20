export type ProxyArticle = {
  source?: {
    id?: string | null;
    name?: string | null;
  };
  author?: string | null;
  title?: string | null;
  description?: string | null;
  url?: string | null;
  urlToImage?: string | null;
  publishedAt?: string | null;
  content?: string | null;
};

export type ProxyNewsResponse = {
  status: string;
  totalResults: number;
  articles: ProxyArticle[];
};

export type ProxyEndpointDebug = {
  endpoint: string;
  url: string;
  query: string;
  ok: boolean;
  status?: number;
  error?: string;
  totalResults?: number;
};

export type ProxyNewsDebug = {
  proxyUrlPresent: boolean;
  anonKeyPresent: boolean;
  requests: ProxyEndpointDebug[];
};

export type JujuyNewsProxyPayload = {
  headlines: ProxyNewsResponse | null;
  everything: ProxyNewsResponse | null;
  debug: ProxyNewsDebug;
};

function getProxyUrl() {
  const value = process.env.NEWS_PROXY_URL;

  if (!value) {
    throw new Error("Missing NEWS_PROXY_URL");
  }

  return value;
}

function getAnonKey() {
  const value = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!value) {
    throw new Error("Missing NEXT_PUBLIC_SUPABASE_ANON_KEY");
  }

  return value;
}

async function callProxy(endpoint: string, query: Record<string, string>) {
  const params = new URLSearchParams(query);
  const url = `${getProxyUrl()}/${endpoint}?${params.toString()}`;
  const response = await fetch(url, {
    headers: {
      apikey: getAnonKey(),
      Authorization: `Bearer ${getAnonKey()}`,
      Accept: "application/json"
    },
    cache: "no-store"
  });

  const responseText = await response.text();
  let payload: ProxyNewsResponse | null = null;

  try {
    payload = JSON.parse(responseText) as ProxyNewsResponse;
  } catch {
    payload = null;
  }

  if (!response.ok) {
    throw {
      message: `News proxy request failed with ${response.status}`,
      debug: {
        endpoint,
        url,
        query: params.toString(),
        ok: false,
        status: response.status,
        error: responseText
      } satisfies ProxyEndpointDebug
    };
  }

  return {
    payload,
    debug: {
      endpoint,
      url,
      query: params.toString(),
      ok: true,
      status: response.status,
      totalResults: payload?.totalResults ?? 0
    } satisfies ProxyEndpointDebug
  };
}

export async function getJujuyNewsProxyPayload(): Promise<JujuyNewsProxyPayload> {
  const debug: ProxyNewsDebug = {
    proxyUrlPresent: Boolean(process.env.NEWS_PROXY_URL),
    anonKeyPresent: Boolean(process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY),
    requests: []
  };

  let headlines: ProxyNewsResponse | null = null;
  let everything: ProxyNewsResponse | null = null;

  try {
    const result = await callProxy("top-headlines", {
      country: "ar",
      q: "jujuy",
      pageSize: "6"
    });
    headlines = result.payload;
    debug.requests.push(result.debug);
  } catch (error: any) {
    debug.requests.push(
      error?.debug ?? {
        endpoint: "top-headlines",
        url: `${process.env.NEWS_PROXY_URL ?? ""}/top-headlines`,
        query: "country=ar&q=jujuy&pageSize=6",
        ok: false,
        error: error?.message ?? "Unknown error"
      }
    );
  }

  try {
    const result = await callProxy("everything", {
      q: "jujuy",
      language: "es",
      sortBy: "publishedAt",
      pageSize: "18"
    });
    everything = result.payload;
    debug.requests.push(result.debug);
  } catch (error: any) {
    debug.requests.push(
      error?.debug ?? {
        endpoint: "everything",
        url: `${process.env.NEWS_PROXY_URL ?? ""}/everything`,
        query: "q=jujuy&language=es&sortBy=publishedAt&pageSize=18",
        ok: false,
        error: error?.message ?? "Unknown error"
      }
    );
  }

  console.log("[news-proxy][server]", JSON.stringify(debug, null, 2));

  return {
    headlines,
    everything,
    debug
  };
}

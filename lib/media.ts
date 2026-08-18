export function toHttpsUrl(url: string | undefined | null): string {
    if (!url) return "";
    if (url.startsWith("http://")) {
        return url.replace(/^http:\/\//i, "https://");
    }
    return url;
}
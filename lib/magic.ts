export function generateMagicLink(): string {
    const instanceId = crypto.randomUUID();
    return instanceId;
}

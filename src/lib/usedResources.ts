/** Feature flag of js-controller 8+, which keeps the used resources (ports, serial ports, ...) per host */
const USED_RESOURCES_FEATURE = 'CONTROLLER_USED_RESOURCES';

/** The used resources API of js-controller 8+, which older @iobroker/types do not know */
interface ResourceAdapter {
    registerUsedResource?: (type: string, data: Record<string, unknown>) => Promise<void>;
    supportsFeature?: (feature: string) => boolean;
}

/**
 * Report a resource this instance uses to js-controller, which lists it per host and warns when it is used twice.
 * Does nothing on a js-controller without the registry.
 *
 * @param adapter the adapter instance
 * @param type the resource type
 * @param data the resource, e.g. { port: 55001, bind: '0.0.0.0' }
 * @returns true if js-controller registered it
 */
export async function registerUsedResource(
    adapter: ioBroker.Adapter,
    type: 'tcpPort' | 'udpPort' | 'serialPort',
    data: Record<string, string | number>,
): Promise<boolean> {
    const resourceAdapter = adapter as unknown as ResourceAdapter;
    if (
        typeof resourceAdapter.registerUsedResource !== 'function' ||
        typeof resourceAdapter.supportsFeature !== 'function' ||
        !resourceAdapter.supportsFeature.call(adapter, USED_RESOURCES_FEATURE)
    ) {
        return false;
    }
    try {
        await resourceAdapter.registerUsedResource.call(adapter, type, data);
        return true;
    } catch (err) {
        adapter.log.warn(
            `Cannot report the used ${type} ${JSON.stringify(data)} to js-controller: ${(err as Error).message}`,
        );
        return false;
    }
}

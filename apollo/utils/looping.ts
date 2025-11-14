
export function forEachEntry<T extends { [key: string]: T[keyof T] }>(
    codeReferenceObject: T,
    callback: (codeName: keyof T, codeValue: T[keyof T]) => void,
): void {
    Object
        .entries(codeReferenceObject)
        .forEach(([key, value]) => {
            callback(key, value as T[keyof T])
        });
}

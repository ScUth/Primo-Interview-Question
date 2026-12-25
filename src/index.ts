export function merge (intcollection_1: number[], intcollection_2: number[], intcollection_3: number[]) : number[] {
    const nestedintcollections : number[][] = [intcollection_1, intcollection_2, intcollection_3];
    const position : number[] = [0, 0, intcollection_3.length - 1];
    const step : number[] = [1, 1, -1];
    const left : number[] = [intcollection_1.length, intcollection_2.length, intcollection_3.length];

    const mergedCollection : number[] = [];
    for (let i = 0; i < intcollection_1.length + intcollection_2.length + intcollection_3.length; i++) {
        let bestIndex : number = -1;
        for (let j = 0; j < 3; j++) {
            if (left[j] && (bestIndex === -1 || nestedintcollections[j][position[j]] < nestedintcollections[bestIndex][position[bestIndex]])) {
                bestIndex = j;
            }
        }
        if (bestIndex !== -1) {
            mergedCollection.push(nestedintcollections[bestIndex][position[bestIndex]]);
            position[bestIndex] += step[bestIndex];
            left[bestIndex]--;
        }
    }
    return mergedCollection
}
import { Util } from "../util/Util.js";

const input: string[] = Util.readTxtAsArray("src/day06/input.txt");

const updateNode = (node: number, connections: number[]): void => {
    if (graph.get(node) === undefined) {
        graph.set(node, connections);
    } else {
        const oldConnections: number[] = graph.get(node) as number[];
        const merged: number[] = [...oldConnections, ...connections].sort((a, b) => a - b);
        graph.set(node, merged);
    }
};

const breadthFirstSearch = (graph: Map<number, number[]>, start: number): Map<number, number> => {
    const distances: Map<number, number> = new Map([[start, 0]]);
    const queue: number[] = [start];

    let head: number = 0;

    while (head < queue.length) {
        const node: number = queue[head++];

        for (const neighbor of graph.get(node) ?? []) {
            if (!distances.has(neighbor)) {
                distances.set(neighbor, distances.get(node)! + 1);
                queue.push(neighbor);
            }
        }
    }

    return distances;
}

const getGraphCenter = (graph: Map<number, number[]>): number[] => {
    let center: number[] = [];
    let minDistance: number = graph.size;

    for (const node of graph.keys()) {
        const distances: Map<number, number> = breadthFirstSearch(graph, node);
        const maxDistance: number = Math.max(...distances.values());

        if (maxDistance < minDistance) {
            minDistance = maxDistance;
            center = [node];
        } else if (maxDistance === minDistance) {
            center.push(node);
        }
    }

    return center;
}

const graph: Map<number, number[]> = new Map<number, number[]>();

for (const instruction of input) {
    const pairs: string[] = instruction.split("-");
    const node: number = parseInt(pairs[0]);
    const connections: number[] = pairs[1].split(",").map((str) => parseInt(str));

    updateNode(node, connections);

    for (const connection of connections) {
        updateNode(connection, [node]);
    }
}

const center: number[] = getGraphCenter(graph)

console.log(center);
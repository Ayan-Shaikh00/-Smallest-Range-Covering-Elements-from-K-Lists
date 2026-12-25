
function smallestRange(nums: number[][]): number[] {
    const k = nums.length;

    const heap: [number, number, number][] = [];
    let maxVal = -Infinity;

    function push(item: [number, number, number]): void {
        heap.push(item);
        let i = heap.length - 1;

        while (i > 0) {
            const p = Math.floor((i - 1) / 2);
            if (heap[p][0] <= heap[i][0]) break;

            [heap[p], heap[i]] = [heap[i], heap[p]];
            i = p;
        }
    }

    function pop(): [number, number, number] {
        const min = heap[0];
        const last = heap.pop()!;

        if (heap.length > 0) {
            heap[0] = last;
            let i = 0;

            while (true) {
                let smallest = i;
                const l = 2 * i + 1;
                const r = 2 * i + 2;

                if (l < heap.length && heap[l][0] < heap[smallest][0])
                    smallest = l;

                if (r < heap.length && heap[r][0] < heap[smallest][0])
                    smallest = r;

                if (smallest === i) break;

                [heap[i], heap[smallest]] = [heap[smallest], heap[i]];
                i = smallest;
            }
        }

        return min;
    }

    // Initialize heap with first element of each list
    for (let i = 0; i < k; i++) {
        push([nums[i][0], i, 0]);
        maxVal = Math.max(maxVal, nums[i][0]);
    }

    let bestStart = heap[0][0];
    let bestEnd = maxVal;

    while (heap.length === k) {
        const [minVal, listIndex, elementIndex] = pop();

        if (
            maxVal - minVal < bestEnd - bestStart ||
            (maxVal - minVal === bestEnd - bestStart &&
                minVal < bestStart)
        ) {
            bestStart = minVal;
            bestEnd = maxVal;
        }

        const nextIndex = elementIndex + 1;

        if (nextIndex === nums[listIndex].length) {
            break;
        }

        const nextVal = nums[listIndex][nextIndex];

        push([nextVal, listIndex, nextIndex]);
        maxVal = Math.max(maxVal, nextVal);
    }

    return [bestStart, bestEnd];
}

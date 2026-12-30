class SortStrategy {
  sort(data) {
    throw new Error("Method sort() harus diimplementasikan");
  }
}


class ShellSort extends SortStrategy {
  sort(data) {
    const arr = [...data]; 
    let comparisons = 0;
    const n = arr.length;
    
    const start = performance.now();

    for (let gap = Math.floor(n / 2); gap > 0; gap = Math.floor(gap / 2)) {
      for (let i = gap; i < n; i++) {
        const temp = arr[i];
        let j = i;
        while (j >= gap) {
          comparisons++;
          if (arr[j - gap].businessUnit.toLowerCase() > temp.businessUnit.toLowerCase()) {
            arr[j] = arr[j - gap];
            j -= gap;
          } else {
            break;
          }
        }
        arr[j] = temp;
      }
    }

    const end = performance.now();
    return {
      sortedData: arr,
      timeMs: end - start,
      comparisons: comparisons,
      algorithm: "Shell Sort (Iteratif)"
    };
  }
}


class QuickSort extends SortStrategy {
  sort(data) {
    const arr = [...data];
    let comparisons = 0;

    const start = performance.now();

    const recursiveSort = (low, high) => {
      while (low < high) {
        const pivot = arr[high].businessUnit.toLowerCase();
        let i = low - 1;

        for (let j = low; j < high; j++) {
          comparisons++;
          if (arr[j].businessUnit.toLowerCase() <= pivot) {
            i++;
            const temp = arr[i];
            arr[i] = arr[j];
            arr[j] = temp;
          }
        }

        const temp = arr[i + 1];
        arr[i + 1] = arr[high];
        arr[high] = temp;
        const pi = i + 1;

        if (pi - low < high - pi) {
          recursiveSort(low, pi -1);
          low = pi + 1;
        } else {
          recursiveSort(pi + 1, high);
          high = pi - 1;
        }
      }
    };

    recursiveSort(0, arr.length - 1);

    const end = performance.now();
    return {
      sortedData: arr,
      timeMs: end - start,
      comparisons: comparisons,
      algorithm: "quick Sort(rekursif)"
    };
  }
}


class SortContext {
  constructor() {
    this.strategies = {
      shell: new ShellSort(),
      quick: new QuickSort()
    };
  }
  execute(strategyKey, data) {
    return this.strategies[strategyKey].sort(data);
  }
}
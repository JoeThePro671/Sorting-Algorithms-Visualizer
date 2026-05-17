def bubble_sort(arr):
    array = list(arr)
    n = len(array)
    steps = []

    for i in range(n - 1):
        swapped = False

        for j in range(n - 1 - i):
            steps.append({
                "type": "compare",
                "indices": [j, j + 1],
                "array": array.copy()
            })

            if array[j] > array[j + 1]:
                array[j], array[j + 1] = array[j + 1], array[j]
                swapped = True

                steps.append({
                    "type": "swap",
                    "indices": [j, j + 1],
                    "array": array.copy()
                })

        steps.append({
            "type": "sorted",
            "index": n - 1 - i,
            "array": array.copy()
        })

        if not swapped:
            break

    for i in range(n):
        steps.append({
            "type": "sorted",
            "index": i,
            "array": array.copy()
        })

    return steps


def selection_sort(arr):
    array = list(arr)
    n = len(array)
    steps = []

    for i in range(n):
        min_idx = i

        steps.append({
            "type": "current",
            "index": i,
            "array": array.copy()
        })

        for j in range(i + 1, n):
            steps.append({
                "type": "compare",
                "indices": [min_idx, j],
                "array": array.copy()
            })

            if array[j] < array[min_idx]:
                min_idx = j

                steps.append({
                    "type": "minimum",
                    "index": min_idx,
                    "array": array.copy()
                })

        if min_idx != i:
            array[i], array[min_idx] = array[min_idx], array[i]

            steps.append({
                "type": "swap",
                "indices": [i, min_idx],
                "array": array.copy()
            })

        steps.append({
            "type": "sorted",
            "index": i,
            "array": array.copy()
        })

    return steps


def insertion_sort(arr):
    array = list(arr)
    steps = []

    if len(array) > 0:
        steps.append({
            "type": "sorted",
            "index": 0,
            "array": array.copy()
        })

    for i in range(1, len(array)):
        key = array[i]
        j = i - 1

        steps.append({
            "type": "current",
            "index": i,
            "array": array.copy()
        })

        while j >= 0 and array[j] > key:
            steps.append({
                "type": "compare",
                "indices": [j, j + 1],
                "array": array.copy()
            })

            array[j + 1] = array[j]

            steps.append({
                "type": "overwrite",
                "index": j + 1,
                "value": array[j + 1],
                "array": array.copy()
            })

            j -= 1

        array[j + 1] = key

        steps.append({
            "type": "overwrite",
            "index": j + 1,
            "value": key,
            "array": array.copy()
        })

    for i in range(len(array)):
        steps.append({
            "type": "sorted",
            "index": i,
            "array": array.copy()
        })

    return steps


def merge_sort(arr):
    array = list(arr)
    steps = []

    def merge(left, mid, right):
        left_part = array[left:mid + 1]
        right_part = array[mid + 1:right + 1]

        i = j = 0
        k = left

        while i < len(left_part) and j < len(right_part):
            steps.append({
                "type": "compare",
                "indices": [left + i, mid + 1 + j],
                "array": array.copy()
            })

            if left_part[i] <= right_part[j]:
                array[k] = left_part[i]
                i += 1
            else:
                array[k] = right_part[j]
                j += 1

            steps.append({
                "type": "overwrite",
                "index": k,
                "value": array[k],
                "array": array.copy()
            })

            k += 1

        while i < len(left_part):
            array[k] = left_part[i]

            steps.append({
                "type": "overwrite",
                "index": k,
                "value": array[k],
                "array": array.copy()
            })

            i += 1
            k += 1

        while j < len(right_part):
            array[k] = right_part[j]

            steps.append({
                "type": "overwrite",
                "index": k,
                "value": array[k],
                "array": array.copy()
            })

            j += 1
            k += 1

    def merge_sort_recursive(left, right):
        if left >= right:
            return

        mid = (left + right) // 2
        merge_sort_recursive(left, mid)
        merge_sort_recursive(mid + 1, right)
        merge(left, mid, right)

    merge_sort_recursive(0, len(array) - 1)

    for i in range(len(array)):
        steps.append({
            "type": "sorted",
            "index": i,
            "array": array.copy()
        })

    return steps


def quick_sort(arr):
    array = list(arr)
    steps = []

    def partition(low, high):
        pivot = array[high]

        steps.append({
            "type": "pivot",
            "index": high,
            "array": array.copy()
        })

        i = low - 1

        for j in range(low, high):
            steps.append({
                "type": "compare",
                "indices": [j, high],
                "array": array.copy()
            })

            if array[j] <= pivot:
                i += 1

                if i != j:
                    array[i], array[j] = array[j], array[i]

                    steps.append({
                        "type": "swap",
                        "indices": [i, j],
                        "array": array.copy()
                    })

        array[i + 1], array[high] = array[high], array[i + 1]

        steps.append({
            "type": "swap",
            "indices": [i + 1, high],
            "array": array.copy()
        })

        steps.append({
            "type": "sorted",
            "index": i + 1,
            "array": array.copy()
        })

        return i + 1

    def quick_sort_recursive(low, high):
        if low < high:
            pi = partition(low, high)
            quick_sort_recursive(low, pi - 1)
            quick_sort_recursive(pi + 1, high)
        elif low == high:
            steps.append({
                "type": "sorted",
                "index": low,
                "array": array.copy()
            })

    quick_sort_recursive(0, len(array) - 1)

    for i in range(len(array)):
        steps.append({
            "type": "sorted",
            "index": i,
            "array": array.copy()
        })

    return steps

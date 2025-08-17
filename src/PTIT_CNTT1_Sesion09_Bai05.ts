class DataStore<T> {
    private data: T[] = [];

    add(item: T): void {
        this.data.push(item);
    }

    getAll(): T[] {
        return this.data;
    }

    remove(index: number): void {
        this.data.splice(index, 1);
    }
}

const store = new DataStore<number>();
store.add(5);
store.add(10);
console.log(store.getAll()); 
store.remove(0);
console.log(store.getAll()); 
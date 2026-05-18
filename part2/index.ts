interface IUser {
  name: string;
  age: number;
  hello(): void;
}

class User implements IUser {
  public name: string;
  public age: number;

  public constructor(name: string, age: number) {
    this.name = name;
    this.age = age;
  }

  public hello(): void {
    console.log(`Hi! My name is ${this.name}. And I am ${this.age} years old.`);
  }
}

type UserAlias = {
  name: string;
  age: number;
  hello(): void;
};

type Point = { x: number; y: number };

function distance(x1: number, y1: number, x2: number, y2: number): number;
function distance(p1: Point, p2: Point): number;
function distance(a: number | Point, b: number | Point, c?: number, d?: number): number {
  const toPoint = (v1: number | Point, v2: number | Point, v3?: number, v4?: number): { p1: Point; p2: Point } | null => {
    if (typeof v1 === "number" && typeof v2 === "number" && typeof v3 === "number" && typeof v4 === "number") {
      return { p1: { x: v1, y: v2 }, p2: { x: v3, y: v4 } };
    }
    if (typeof v1 === "object" && typeof v2 === "object" && v1 !== null && v2 !== null && typeof v1.x === "number" && typeof v1.y === "number" && typeof v2.x === "number" && typeof v2.y === "number") {
      return { p1: v1, p2: v2 };
    }
    return null;
  };

  const pair = toPoint(a, b, c, d);
  if (pair === null) {
    throw new Error("Invalid arguments");
  }

  const dx: number = pair.p2.x - pair.p1.x;
  const dy: number = pair.p2.y - pair.p1.y;
  return Math.sqrt(dx * dx + dy * dy);
}

class TreeNode {
  public value: number;
  public left: TreeNode | null;
  public right: TreeNode | null;

  public constructor(value: number) {
    this.value = value;
    this.left = null;
    this.right = null;
  }
}

class BinarySearchTree {
  private root: TreeNode | null;

  public constructor() {
    this.root = null;
  }

  public insert(value: number): void {
    this.root = this.insertRec(this.root, value);
  }

  public contains(value: number): boolean {
    return this.searchNode(this.root, value) !== null;
  }

  public update(oldValue: number, newValue: number): boolean {
    const deleted: boolean = this.delete(oldValue);
    if (!deleted) return false;
    this.insert(newValue);
    return true;
  }

  public delete(value: number): boolean {
    const res = this.deleteRec(this.root, value);
    this.root = res.node;
    return res.deleted;
  }

  public height(): number {
    return this.heightRec(this.root);
  }

  public inOrder(): number[] {
    const result: number[] = [];
    this.inOrderRec(this.root, result);
    return result;
  }

  private insertRec(node: TreeNode | null, value: number): TreeNode {
    if (node === null) return new TreeNode(value);
    if (value < node.value) node.left = this.insertRec(node.left, value);
    else if (value > node.value) node.right = this.insertRec(node.right, value);
    return node;
  }

  private searchNode(node: TreeNode | null, value: number): TreeNode | null {
    let cur: TreeNode | null = node;
    while (cur !== null) {
      if (value === cur.value) return cur;
      cur = value < cur.value ? cur.left : cur.right;
    }
    return null;
  }

  private deleteRec(node: TreeNode | null, value: number): { node: TreeNode | null; deleted: boolean } {
    if (node === null) return { node: null, deleted: false };

    if (value < node.value) {
      const leftRes = this.deleteRec(node.left, value);
      node.left = leftRes.node;
      return { node, deleted: leftRes.deleted };
    }

    if (value > node.value) {
      const rightRes = this.deleteRec(node.right, value);
      node.right = rightRes.node;
      return { node, deleted: rightRes.deleted };
    }

    if (node.left === null) return { node: node.right, deleted: true };
    if (node.right === null) return { node: node.left, deleted: true };

    const minRes = this.removeMin(node.right);
    node.value = minRes.minValue;
    node.right = minRes.node;
    return { node, deleted: true };
  }

  private removeMin(node: TreeNode): { minValue: number; node: TreeNode | null } {
    if (node.left === null) {
      return { minValue: node.value, node: node.right };
    }
    const res = this.removeMin(node.left);
    node.left = res.node;
    return { minValue: res.minValue, node };
  }

  private heightRec(node: TreeNode | null): number {
    if (node === null) return 0;
    const hl = this.heightRec(node.left);
    const hr = this.heightRec(node.right);
    return 1 + (hl > hr ? hl : hr);
  }

  private inOrderRec(node: TreeNode | null, out: number[]): void {
    if (node === null) return;
    this.inOrderRec(node.left, out);
    out.push(node.value);
    this.inOrderRec(node.right, out);
  }
}

interface HttpClient {
  get(url: string): string;
}

class LegacyHttp {
  public request(endpoint: string): string {
    return `legacy:${endpoint}`;
  }
}

class HttpAdapter implements HttpClient {
  private legacy: LegacyHttp;

  public constructor(legacy: LegacyHttp) {
    this.legacy = legacy;
  }

  public get(url: string): string {
    return this.legacy.request(url);
  }
}

type Comparator<T> = (a: T, b: T) => number;

interface SortStrategy<T> {
  sort(items: T[], compare: Comparator<T>): T[];
}

class BuiltInSortStrategy<T> implements SortStrategy<T> {
  public sort(items: T[], compare: Comparator<T>): T[] {
    return [...items].sort(compare);
  }
}

class BubbleSortStrategy<T> implements SortStrategy<T> {
  public sort(items: T[], compare: Comparator<T>): T[] {
    const arr: T[] = [...items];
    for (let i = 0; i < arr.length; i++) {
      for (let j = 0; j + 1 < arr.length - i; j++) {
        if (compare(arr[j], arr[j + 1]) > 0) {
          const tmp: T = arr[j];
          arr[j] = arr[j + 1];
          arr[j + 1] = tmp;
        }
      }
    }
    return arr;
  }
}

class Sorter<T> {
  private strategy: SortStrategy<T>;

  public constructor(strategy: SortStrategy<T>) {
    this.strategy = strategy;
  }

  public setStrategy(strategy: SortStrategy<T>): void {
    this.strategy = strategy;
  }

  public run(items: T[], compare: Comparator<T>): T[] {
    return this.strategy.sort(items, compare);
  }
}

interface Observer<T> {
  update(event: T): void;
}

class Subject<T> {
  private observers: Set<Observer<T>>;

  public constructor() {
    this.observers = new Set<Observer<T>>();
  }

  public subscribe(observer: Observer<T>): void {
    this.observers.add(observer);
  }

  public unsubscribe(observer: Observer<T>): void {
    this.observers.delete(observer);
  }

  public notify(event: T): void {
    for (const o of this.observers) o.update(event);
  }
}

class ConsoleObserver implements Observer<string> {
  public update(event: string): void {
    console.log(`observer:${event}`);
  }
}

const runEl = document.getElementById("run");
const outEl = document.getElementById("out");

if (!(runEl instanceof HTMLButtonElement)) throw new Error("Missing #run button");
if (!(outEl instanceof HTMLPreElement)) throw new Error("Missing #out pre");

const write = (s: string): void => {
  outEl.textContent += s + "\n";
};

const demo = (): void => {
  outEl.textContent = "";

  const u1: IUser = new User("Dan", 21);
  const u2: UserAlias = new User("Ann", 22);
  u1.hello();
  u2.hello();
  write(`user1=${u1.name},${u1.age}`);
  write(`user2=${u2.name},${u2.age}`);

  write(`distance(0,0,3,4)=${distance(0, 0, 3, 4)}`);
  write(`distance({1,2},{4,6})=${distance({ x: 1, y: 2 }, { x: 4, y: 6 })}`);

  const bst = new BinarySearchTree();
  [8, 3, 10, 1, 6, 14, 4, 7, 13].forEach((n: number) => bst.insert(n));
  write(`bst.inOrder=${bst.inOrder().join(",")}`);
  write(`bst.contains(7)=${bst.contains(7)}`);
  write(`bst.height=${bst.height()}`);
  write(`bst.delete(3)=${bst.delete(3)}`);
  write(`bst.inOrder=${bst.inOrder().join(",")}`);
  write(`bst.update(7,5)=${bst.update(7, 5)}`);
  write(`bst.inOrder=${bst.inOrder().join(",")}`);

  const client: HttpClient = new HttpAdapter(new LegacyHttp());
  write(client.get("/users"));

  const sorter = new Sorter<number>(new BuiltInSortStrategy<number>());
  const data: number[] = [5, 2, 9, 1, 5, 6];
  write(`strategy(builtin)=${sorter.run(data, (a: number, b: number) => a - b).join(",")}`);
  sorter.setStrategy(new BubbleSortStrategy<number>());
  write(`strategy(bubble)=${sorter.run(data, (a: number, b: number) => a - b).join(",")}`);

  const subject = new Subject<string>();
  const obs = new ConsoleObserver();
  subject.subscribe(obs);
  subject.notify("hello");
  subject.unsubscribe(obs);
  subject.notify("bye");
  write("observer events printed to console");
};

runEl.addEventListener("click", demo);